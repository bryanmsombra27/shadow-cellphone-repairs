import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateCellphoneDto } from "./dto/create-cellphone.dto.js";
import { UpdateCellphoneDto } from "./dto/update-cellphone.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
import { or } from "@prisma/orm-postgres/orm-client";
@Injectable()
export class CellphoneService {
  private readonly db = db.orm.public;

  async create(createCellphoneDto: CreateCellphoneDto) {
    const { brand_id, model_id } = createCellphoneDto;

    const cellphone = await this.db.Cellphone.include("brand")
      .include("model")
      .include("tutorials")
      .include("cellphone_parts")
      .create({
        brand_id,
        model_id,
      });
    if (!cellphone)
      throw new BadRequestException("No fue posible crear el telefono");

    return {
      message: "Telefono creado con exito",
      cellphone,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const cellphone = this.db.Cellphone;

    if (limit > 0) {
      cellphone.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      cellphone.offset(+offset);
    }

    const cellphones =
      search != ""
        ? await this.handleSearch(search)
        : await cellphone
            .include("brand")
            .include("model")
            .include("tutorials")
            .include("cellphone_parts")
            .all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await cellphone.aggregate((m) => ({ total: m.count() }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      cellphones,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const cellphone = await this.db.Cellphone.include("brand")
      .include("model")
      .include("tutorials")
      .include("cellphone_parts")
      .where({ id })
      .first();

    if (!cellphone) throw new NotFoundException("No se encontro el telefono");

    return cellphone;
  }

  async update(id: string, updateCellphoneDto: UpdateCellphoneDto) {
    const cellphone = await this.findOne(id);

    const updatedPhone = await this.db.Cellphone.include("brand")
      .include("model")
      .include("tutorials")
      .include("cellphone_parts")
      .where({ id })
      .update({
        brand_id: updateCellphoneDto.brand_id ?? cellphone.brand_id,
        model_id: updateCellphoneDto.model_id ?? cellphone.model_id,
      });
    if (!updatedPhone)
      throw new BadRequestException("No fue posible actualizar el telefono");

    return {
      message: "Telefono actualizado con exito!",
      cellphone: updatedPhone,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const cellphone = await this.db.Cellphone.include("brand")
      .include("model")
      .include("tutorials")
      .include("cellphone_parts")
      .where({ id })
      .delete();

    return {
      message: "telefono eliminado con exito!",
      cellphone,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.Cellphone.include("brand")

        .include("model")
        .where((cell) =>
          or(
            cell.brand.some((b) => b.name.fullTextMatches(q)),
            cell.model.some((m) => m.name.fullTextMatches(q)),
          ),
        )
        .include("tutorials")
        .include("cellphone_parts")
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.Cellphone.where((cell) =>
      or(
        cell.brand.some((b) => b.name.fullTextMatches(q)),
        cell.model.some((m) => m.name.fullTextMatches(q)),
      ),
    ).aggregate((b) => ({ total: b.count() }));
  }
}

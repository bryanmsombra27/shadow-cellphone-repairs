import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateCellphonePartDto } from "./dto/create-cellphone-part.dto.js";
import { UpdateCellphonePartDto } from "./dto/update-cellphone-part.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
@Injectable()
export class CellphonePartService {
  private readonly db = db.orm.public;
  async create(createCellphonePartDto: CreateCellphonePartDto) {
    const { cellphone_id, problem_name_id, cellphone_part_purchase, notes } =
      createCellphonePartDto;

    const cellphonePart = await this.db.CellphonePart.include(
      "phone",
      (phone) => phone.include("brand").include("model"),
    )
      .include("problem")
      .create({
        cellphone_id,
        problem_name_id,
        cellphone_part_purchase,
        notes,
      });

    if (!cellphonePart)
      throw new BadRequestException(
        "No fue posible crear el repuesto del celular",
      );

    return {
      message: "Repuesto de celular creado con exito",
      cellphonePart,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const cellphonePart = this.db.CellphonePart;

    if (limit > 0) {
      cellphonePart.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      cellphonePart.offset(+offset);
    }

    if (search! == "") {
      const q = websearchToTsquery(search);
      // cellphonePart.where((mod) => mod.name.fullTextMatches(q));
    }

    const cellphoneParts = await cellphonePart
      .include("phone", (phone) => phone.include("brand").include("model"))
      .include("problem")
      .all();
    const { total } = await cellphonePart.aggregate((m) => ({
      total: m.count(),
    }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      cellphoneParts,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const cellphonePart = await this.db.CellphonePart.where({ id }).first();

    if (!cellphonePart)
      throw new NotFoundException("No se encontro repuesto del celular");

    return cellphonePart;
  }
  async update(id: string, updateCellphonePartDto: UpdateCellphonePartDto) {
    const cellphonePart = await this.findOne(id);

    const updateCellphonePart = await this.db.CellphonePart.include(
      "phone",
      (phone) => phone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .update({
        cellphone_id:
          updateCellphonePartDto.cellphone_id ?? cellphonePart.cellphone_id,
        problem_name_id:
          updateCellphonePartDto.problem_name_id ??
          cellphonePart.problem_name_id,
        cellphone_part_purchase:
          updateCellphonePartDto.cellphone_part_purchase ??
          cellphonePart.cellphone_part_purchase,
        notes: updateCellphonePartDto.notes ?? cellphonePart.notes,
      });
    if (!updateCellphonePart)
      throw new BadRequestException(
        "No fue posible actualizar el repuesto del celular",
      );

    return {
      message: "repuesto actualizado con exito!",
      cellphonePart: updateCellphonePart,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const cellphonePart = await this.db.CellphonePart.include(
      "phone",
      (phone) => phone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .delete();
    return {
      message: "Respuesto eliminado con exito!",
      cellphonePart,
    };
  }
}

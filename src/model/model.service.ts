import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateModelDto } from "./dto/create-model.dto.js";
import { UpdateModelDto } from "./dto/update-model.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
@Injectable()
export class ModelService {
  private readonly db = db.orm.public;

  async create(createModelDto: CreateModelDto) {
    const model = await this.db.Model.create({
      name: createModelDto.name,
    });

    if (!model) throw new BadRequestException("No fue posible crear el modelo");

    return {
      message: "Modelo creado con exito!",
      model,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const model = this.db.Model;

    if (limit > 0) {
      model.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      model.offset(+offset);
    }

    const models =
      search != "" ? await this.handleSearch(search) : await model.all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await model.aggregate((m) => ({ total: m.count() }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      models,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }
  async findOne(id: string) {
    const model = await this.db.Model.where({ id }).first();

    if (!model) throw new NotFoundException("No se encontro el modelo");

    return model;
  }

  async update(id: string, updateModelDto: UpdateModelDto) {
    const model = await this.findOne(id);

    const updateModel = await this.db.Model.where({ id }).update({
      name: updateModelDto.name ?? model.name,
    });

    return {
      message: "Modelo actualizado con exito!",
      model: updateModel,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const model = await this.db.Model.where({ id }).delete();

    return {
      message: "Modelo eliminado con exito!",
      model,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.Model.where((mod) => mod.name.fullTextMatches(q))
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.Model.where((mod) => mod.name.fullTextMatches(q)).aggregate(
      (b) => ({ total: b.count() }),
    );
  }
}

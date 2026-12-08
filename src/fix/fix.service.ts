import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateFixDto } from "./dto/create-fix.dto.js";
import { UpdateFixDto } from "./dto/update-fix.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
@Injectable()
export class FixService {
  private readonly db = db.orm.public;

  async create(createFixDto: CreateFixDto) {
    const { cellphone_id, mercado, problem_name_id, tutorial } = createFixDto;

    const fix = await this.db.Fix.create({
      cellphone_id,
      mercado,
      problem_name_id,
      tutorial,
    });

    if (!fix) throw new BadRequestException("No fue posible crear el Fix");

    return {
      message: "Fix creado correctamente!",
      fix,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const fix = this.db.Fix;

    if (limit > 0) {
      fix.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      fix.offset(+offset);
    }

    if (search! == "") {
      const q = websearchToTsquery(search);
      // fix.where((mod) => mod.name.fullTextMatches(q));
    }

    const fixes = await fix
      .include("phone", (phone) => phone.include("brand").include("model"))
      .all();
    const { total } = await fix.aggregate((m) => ({
      total: m.count(),
    }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      fixes,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const fix = await this.db.Fix.where({ id })
      .include("phone", (phone) => phone.include("brand").include("model"))
      .first();

    if (!fix) throw new NotFoundException("No se encontro el fix");

    return fix;
  }

  async update(id: string, updateFixDto: UpdateFixDto) {
    const fix = await this.findOne(id);

    const fixUpdated = await this.db.Fix.where({ id }).update({
      cellphone_id: updateFixDto.cellphone_id ?? fix.cellphone_id,
      problem_name_id: updateFixDto.problem_name_id ?? fix.problem_name_id,
      tutorial: updateFixDto.tutorial
        ? [...updateFixDto.tutorial, ...fix.tutorial]
        : fix.tutorial,
      mercado: updateFixDto.mercado
        ? [...updateFixDto.mercado, ...fix.mercado]
        : fix.mercado,
    });

    if (!fixUpdated)
      throw new BadRequestException("Noi fue posible actualizar el fix");

    return {
      message: "Fix actualizado correctamente!",
      fix,
    };
  }

  async remove(id: string) {
    await this.findOne(id);
    const fix = await this.db.Fix.where({ id }).delete();

    return {
      message: "Fix eliminado con exito",
      fix,
    };
  }
}

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateProblemnameDto } from "./dto/create-problemname.dto.js";
import { UpdateProblemnameDto } from "./dto/update-problemname.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";

@Injectable()
export class ProblemnameService {
  private readonly db = db.orm.public;

  async create(createProblemnameDto: CreateProblemnameDto) {
    const { description, name } = createProblemnameDto;

    const problemName = await this.db.ProblemName.create({
      name,
      description,
    });

    if (!problemName)
      throw new BadRequestException(
        "No fue posible crear el nombre del problema",
      );

    return {
      message: "Nombre del problema creado con exito!",
      problemName,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const problemName = this.db.ProblemName;

    if (limit > 0) {
      problemName.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      problemName.offset(+offset);
    }

    const problemNames =
      search != "" ? await this.handleSearch(search) : await problemName.all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await problemName.aggregate((m) => ({
            total: m.count(),
          }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      problemNames,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const problemName = await this.db.ProblemName.where({ id }).first();
    if (!problemName)
      throw new NotFoundException("No se encontro el nombre del problema");

    return problemName;
  }

  async update(id: string, updateProblemnameDto: UpdateProblemnameDto) {
    const problemName = await this.findOne(id);
    const UpdateProblemname = await this.db.ProblemName.where({ id }).update({
      description: updateProblemnameDto.description ?? problemName.description,
      name: updateProblemnameDto.name ?? problemName.name,
    });

    return {
      message: "Nombre del problema actualizado",
      problemName: UpdateProblemname,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const problemName = await this.db.ProblemName.where({ id }).delete();

    return {
      message: "Nombre del problema eliminado con exito",
      problemName,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.ProblemName.where((mod) => mod.name.fullTextMatches(q))
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.ProblemName.where((mod) =>
      mod.name.fullTextMatches(q),
    ).aggregate((b) => ({ total: b.count() }));
  }
}

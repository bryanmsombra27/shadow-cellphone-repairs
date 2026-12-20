import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateTutorialDto } from "./dto/create-tutorial.dto.js";
import { UpdateTutorialDto } from "./dto/update-tutorial.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
import { or } from "@prisma/orm-postgres/orm-client";

@Injectable()
export class TutorialService {
  private readonly db = db.orm.public;

  async create(createTutorialDto: CreateTutorialDto) {
    const { cellphone_id, problem_name_id, tutorial, notes } =
      createTutorialDto;

    const tutorialInstansce = await this.db.Tutorial.include("phone", (phone) =>
      phone.include("brand").include("model"),
    )
      .include("problem")
      .create({
        cellphone_id,
        problem_name_id,
        tutorial,
        notes,
      });

    if (!tutorialInstansce)
      throw new BadRequestException("No fue posible crear el tutorial");

    return {
      message: "Tutorial creado con exito",
      tutorial: tutorialInstansce,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const tutorial = this.db.Tutorial;

    if (limit > 0) {
      tutorial.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      tutorial.offset(+offset);
    }

    const tutorials =
      search != ""
        ? await this.handleSearch(search)
        : await tutorial
            .include("phone", (phone) =>
              phone.include("brand").include("model"),
            )
            .include("problem")
            .all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await tutorial.aggregate((m) => ({
            total: m.count(),
          }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      tutorials,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const tutorial = await this.db.Tutorial.where({ id }).first();

    if (!tutorial) throw new NotFoundException("No se encontro tutorial");

    return tutorial;
  }

  async update(id: string, updateTutorialDto: UpdateTutorialDto) {
    const tutorial = await this.findOne(id);

    const updateTutorial = await this.db.Tutorial.include("phone", (phone) =>
      phone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .update({
        cellphone_id: updateTutorialDto.cellphone_id ?? tutorial.cellphone_id,
        problem_name_id:
          updateTutorialDto.problem_name_id ?? tutorial.problem_name_id,
        tutorial: updateTutorialDto.tutorial ?? tutorial.tutorial,
        notes: updateTutorialDto.notes ?? tutorial.notes,
      });
    if (!updateTutorial)
      throw new BadRequestException("No fue posible actualizar el tutorial");

    return {
      message: "Tutorial actualizado con exito!",
      tutorial: updateTutorial,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const tutorial = await this.db.Tutorial.include("phone", (phone) =>
      phone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .delete();
    return {
      message: "Tutorial eliminado con exito!",
      tutorial,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.Tutorial.include("phone", (phone) =>
        phone.include("brand").include("model"),
      )
        .include("problem")
        .where((cell) =>
          or(
            cell.problem.some((p) => p.name.fullTextMatches(q)),

            cell.phone.some((c) =>
              c.brand.some((b) => b.name.fullTextMatches(q)),
            ),
            cell.phone.some((c) =>
              c.model.some((m) => m.name.fullTextMatches(q)),
            ),
          ),
        )
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.Tutorial.where((cell) =>
      or(
        cell.problem.some((p) => p.name.fullTextMatches(q)),

        cell.phone.some((c) => c.brand.some((b) => b.name.fullTextMatches(q))),
        cell.phone.some((c) => c.model.some((m) => m.name.fullTextMatches(q))),
      ),
    ).aggregate((b) => ({ total: b.count() }));
  }
}

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateProblemDto } from "./dto/create-problem.dto.js";
import { UpdateProblemDto } from "./dto/update-problem.dto.js";
import { db } from "../prisma/db.ts";
import type { PaginationDto } from "../common/pagination.dto.ts";
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text";
import { or } from "@prisma/orm-postgres/orm-client";
@Injectable()
export class ProblemService {
  private readonly db = db.orm.public;

  async create(createProblemDto: CreateProblemDto) {
    const { cellphone_id, problem_name_id, status, user_comments } =
      createProblemDto;

    const problem = await this.db.Problem.include("cellPhone", (cellphone) =>
      cellphone.include("brand").include("model"),
    )
      .include("problem")
      .create({
        cellphone_id,
        problem_name_id,
        user_comments,
        status,
      });

    if (!problem)
      throw new BadRequestException("No fue posible crear el problema");

    return {
      message: "Problema creado con exito!",
      problem,
    };
  }

  async findAll(paginationDto: PaginationDto) {
    const page = paginationDto.page ?? 1;
    const limit = paginationDto.limit ?? 10;
    const search = paginationDto.search ?? "";
    const problem = this.db.Problem;

    if (limit > 0) {
      problem.limit(+limit);
    }

    if (page && limit) {
      const offset = (+page - 1) * limit;
      problem.offset(+offset);
    }

    const problems =
      search != ""
        ? await this.handleSearch(search)
        : await problem
            .include("cellPhone", (cellphone) =>
              cellphone.include("brand").include("model"),
            )
            .include("problem")
            .all();
    const { total } =
      search != ""
        ? await this.handleSearchCounter(search)
        : await problem.aggregate((m) => ({
            total: m.count(),
          }));

    // ceil redondear hacia arriba
    const totalPages = Math.ceil(+total / +limit);

    return {
      problems,
      paginas_totales: totalPages,
      page,
      total_registros: total,
    };
  }

  async findOne(id: string) {
    const problem = await this.db.Problem.include("cellPhone", (cellphone) =>
      cellphone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .first();
    if (!problem) throw new NotFoundException("No se encontro el problema");

    return problem;
  }

  async update(id: string, updateProblemDto: UpdateProblemDto) {
    const problem = await this.findOne(id);
    const updateProblem = await this.db.Problem.include(
      "cellPhone",
      (cellphone) => cellphone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .update({
        cellphone_id: updateProblemDto.cellphone_id ?? problem.cellphone_id,
        problem_name_id:
          updateProblemDto.problem_name_id ?? problem.problem_name_id,
        status: updateProblemDto.status ?? problem.status,
        user_comments: updateProblemDto.user_comments ?? problem.user_comments,
      });

    if (!updateProblem) {
      throw new BadRequestException("No fue posible actualizar el problema");
    }

    return {
      message: "Problema actualizado con exito!",
      problem: updateProblem,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const problem = await this.db.Problem.include("cellPhone", (cellphone) =>
      cellphone.include("brand").include("model"),
    )
      .include("problem")
      .where({ id })
      .delete();

    return {
      message: "Problema eliminado con exito!",
      problem,
    };
  }

  private handleSearch(search: string) {
    if (search != "") {
      const q = websearchToTsquery(search);
      return this.db.Problem.include("cellPhone", (cellphone) =>
        cellphone.include("brand").include("model"),
      )
        .include("problem")
        .where((cell) =>
          or(
            cell.problem.some((p) => p.name.fullTextMatches(q)),

            cell.cellPhone.some((c) =>
              c.brand.some((b) => b.name.fullTextMatches(q)),
            ),
            cell.cellPhone.some((c) =>
              c.model.some((m) => m.name.fullTextMatches(q)),
            ),
            // cell.brand.some((b) => b.name.fullTextMatches(q)),
            // cell.model.some((m) => m.name.fullTextMatches(q)),
          ),
        )
        .all()
        .toArray();
    }
  }

  private handleSearchCounter(search: string) {
    const q = websearchToTsquery(search);
    return this.db.Problem.where((cell) =>
      or(
        cell.problem.some((p) => p.name.fullTextMatches(q)),

        cell.cellPhone.some((c) =>
          c.brand.some((b) => b.name.fullTextMatches(q)),
        ),
        cell.cellPhone.some((c) =>
          c.model.some((m) => m.name.fullTextMatches(q)),
        ),
      ),
    ).aggregate((b) => ({ total: b.count() }));
  }
}

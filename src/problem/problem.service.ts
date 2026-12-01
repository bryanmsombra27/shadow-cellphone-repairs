import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateProblemDto } from "./dto/create-problem.dto.js";
import { UpdateProblemDto } from "./dto/update-problem.dto.js";
import { db } from "../prisma/db.ts";

@Injectable()
export class ProblemService {
  private readonly db = db.orm.public;

  async create(createProblemDto: CreateProblemDto) {
    const { cellphone_id, problem_name_id, status, user_comments } =
      createProblemDto;

    const problem = await this.db.Problem.create({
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

  findAll() {
    return `This action returns all problem`;
  }

  async findOne(id: string) {
    const problem = await this.db.Problem.where({ id }).first();
    if (!problem) throw new NotFoundException("No se encontro el problema");

    return problem;
  }

  async update(id: string, updateProblemDto: UpdateProblemDto) {
    const problem = await this.findOne(id);
    const updateProblem = await this.db.Problem.where({ id }).update({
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

    const problem = await this.db.Problem.where({ id }).delete();

    return {
      message: "Problema eliminado con exito!",
      problem,
    };
  }
}

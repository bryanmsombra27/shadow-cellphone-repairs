import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { ProblemService } from "./problem.service.js";
import { CreateProblemDto } from "./dto/create-problem.dto.js";
import { UpdateProblemDto } from "./dto/update-problem.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("problem")
export class ProblemController {
  constructor(private readonly problemService: ProblemService) {}

  @Post()
  create(@Body() createProblemDto: CreateProblemDto) {
    return this.problemService.create(createProblemDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.problemService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.problemService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateProblemDto: UpdateProblemDto) {
    return this.problemService.update(id, updateProblemDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.problemService.remove(id);
  }
}

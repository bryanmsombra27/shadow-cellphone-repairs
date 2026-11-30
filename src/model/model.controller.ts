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
import { ModelService } from "./model.service.js";
import { CreateModelDto } from "./dto/create-model.dto.js";
import { UpdateModelDto } from "./dto/update-model.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("model")
export class ModelController {
  constructor(private readonly modelService: ModelService) {}

  @Post()
  create(@Body() createModelDto: CreateModelDto) {
    return this.modelService.create(createModelDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.modelService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.modelService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateModelDto: UpdateModelDto) {
    return this.modelService.update(id, updateModelDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.modelService.remove(id);
  }
}

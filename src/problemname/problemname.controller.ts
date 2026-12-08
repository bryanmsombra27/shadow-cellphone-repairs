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
import { ProblemnameService } from "./problemname.service.js";
import { CreateProblemnameDto } from "./dto/create-problemname.dto.js";
import { UpdateProblemnameDto } from "./dto/update-problemname.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("problem-name")
export class ProblemnameController {
  constructor(private readonly problemnameService: ProblemnameService) {}

  @Post()
  create(@Body() createProblemnameDto: CreateProblemnameDto) {
    return this.problemnameService.create(createProblemnameDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.problemnameService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.problemnameService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateProblemnameDto: UpdateProblemnameDto,
  ) {
    return this.problemnameService.update(id, updateProblemnameDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.problemnameService.remove(id);
  }
}

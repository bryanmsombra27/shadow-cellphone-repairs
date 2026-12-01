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
import { FixService } from "./fix.service.js";
import { CreateFixDto } from "./dto/create-fix.dto.js";
import { UpdateFixDto } from "./dto/update-fix.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("fix")
export class FixController {
  constructor(private readonly fixService: FixService) {}

  @Post()
  create(@Body() createFixDto: CreateFixDto) {
    return this.fixService.create(createFixDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.fixService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.fixService.findOne(id);
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateFixDto: UpdateFixDto) {
    return this.fixService.update(id, updateFixDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.fixService.remove(id);
  }
}

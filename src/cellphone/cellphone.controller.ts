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
import { CellphoneService } from "./cellphone.service.js";
import { CreateCellphoneDto } from "./dto/create-cellphone.dto.js";
import { UpdateCellphoneDto } from "./dto/update-cellphone.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("cellphone")
export class CellphoneController {
  constructor(private readonly cellphoneService: CellphoneService) {}

  @Post()
  create(@Body() createCellphoneDto: CreateCellphoneDto) {
    return this.cellphoneService.create(createCellphoneDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.cellphoneService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.cellphoneService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateCellphoneDto: UpdateCellphoneDto,
  ) {
    return this.cellphoneService.update(id, updateCellphoneDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.cellphoneService.remove(id);
  }
}

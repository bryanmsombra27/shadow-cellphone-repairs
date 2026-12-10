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
import { CellphonePartService } from "./cellphone-part.service.js";
import { CreateCellphonePartDto } from "./dto/create-cellphone-part.dto.js";
import { UpdateCellphonePartDto } from "./dto/update-cellphone-part.dto.js";
import { PaginationDto } from "../common/pagination.dto.js";

@Controller("cellphone-part")
export class CellphonePartController {
  constructor(private readonly cellphonePartService: CellphonePartService) {}

  @Post()
  create(@Body() createCellphonePartDto: CreateCellphonePartDto) {
    return this.cellphonePartService.create(createCellphonePartDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.cellphonePartService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.cellphonePartService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateCellphonePartDto: UpdateCellphonePartDto,
  ) {
    return this.cellphonePartService.update(id, updateCellphonePartDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.cellphonePartService.remove(id);
  }
}

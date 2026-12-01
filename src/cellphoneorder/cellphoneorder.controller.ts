import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CellphoneorderService } from './cellphoneorder.service.js';
import { CreateCellphoneorderDto } from './dto/create-cellphoneorder.dto.js';
import { UpdateCellphoneorderDto } from './dto/update-cellphoneorder.dto.js';

@Controller('cellphoneorder')
export class CellphoneorderController {
  constructor(private readonly cellphoneorderService: CellphoneorderService) {}

  @Post()
  create(@Body() createCellphoneorderDto: CreateCellphoneorderDto) {
    return this.cellphoneorderService.create(createCellphoneorderDto);
  }

  @Get()
  findAll() {
    return this.cellphoneorderService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cellphoneorderService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCellphoneorderDto: UpdateCellphoneorderDto) {
    return this.cellphoneorderService.update(+id, updateCellphoneorderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cellphoneorderService.remove(+id);
  }
}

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
import { TutorialService } from "./tutorial.service.js";
import { CreateTutorialDto } from "./dto/create-tutorial.dto.js";
import { UpdateTutorialDto } from "./dto/update-tutorial.dto.js";
import type { PaginationDto } from "../common/pagination.dto.js";

@Controller("tutorial")
export class TutorialController {
  constructor(private readonly tutorialService: TutorialService) {}

  @Post()
  create(@Body() createTutorialDto: CreateTutorialDto) {
    return this.tutorialService.create(createTutorialDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.tutorialService.findAll(paginationDto);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.tutorialService.findOne(id);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateTutorialDto: UpdateTutorialDto,
  ) {
    return this.tutorialService.update(id, updateTutorialDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.tutorialService.remove(id);
  }
}

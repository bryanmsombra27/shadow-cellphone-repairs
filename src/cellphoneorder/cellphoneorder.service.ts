import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateCellphoneorderDto } from "./dto/create-cellphoneorder.dto.js";
import { UpdateCellphoneorderDto } from "./dto/update-cellphoneorder.dto.js";
import { db } from "../prisma/db.ts";
@Injectable()
export class CellphoneorderService {
  private readonly db = db.orm.public;

  async create(createCellphoneorderDto: CreateCellphoneorderDto) {
    const { cellphone_id, status } = createCellphoneorderDto;

    const order = await this.db.CellPhoneOrder.create({
      cellphone_id,
      status,
    });
    if (!order) throw new BadRequestException("No fue posible crear la orden");

    return {
      message: "Orden creada con exito!",
      order,
    };
  }

  async findAll() {
    return `This action returns all cellphoneorder`;
  }

  async findOne(id: string) {
    const order = await this.db.CellPhoneOrder.where({ id }).first();

    if (!order) throw new NotFoundException("No se encontro la orden");

    return order;
  }

  async update(id: string, updateCellphoneorderDto: UpdateCellphoneorderDto) {
    const order = await this.findOne(id);

    const updateOrder = await this.db.CellPhoneOrder.where({ id }).update({
      cellphone_id: updateCellphoneorderDto.cellphone_id ?? order.cellphone_id,
      status: updateCellphoneorderDto.status ?? order.status,
    });
    if (!updateOrder)
      throw new BadRequestException("No fue posible actualizar la orden");

    return {
      message: "Orden actualizada con exito!",
      order,
    };
  }

  async remove(id: string) {
    await this.findOne(id);

    const order = await this.db.CellPhoneOrder.where({ id }).delete();

    return {
      message: "Orden eliminada con exito!",
      order,
    };
  }
}

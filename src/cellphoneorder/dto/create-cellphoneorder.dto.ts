import { IsEnum, IsNotEmpty, IsUUID } from "class-validator";

enum CellphoneOrderStatus {
  Pendiente = "Pendiente",
  "En reparación" = "En reparación",
  Reparado = "Reparado",
  Cancelado = "Cancelado",
  Entregado = "Entregado",
  Pagado = "Pagado",
}

export class CreateCellphoneorderDto {
  @IsUUID()
  @IsNotEmpty()
  cellphone_id!: string;

  @IsNotEmpty()
  @IsEnum(CellphoneOrderStatus, { always: true })
  status!: CellphoneOrderStatus;
}

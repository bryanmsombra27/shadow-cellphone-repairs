import { IsNotEmpty, IsUUID } from "class-validator";

export class CreateCellphoneDto {
  @IsNotEmpty()
  @IsUUID()
  brand_id!: string;

  @IsNotEmpty()
  @IsUUID()
  model_id!: string;
}

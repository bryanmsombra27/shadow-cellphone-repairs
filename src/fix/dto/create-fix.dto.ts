import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  IsUUID,
} from "class-validator";

export class CreateFixDto {
  @IsNotEmpty()
  @IsUUID()
  problem_name_id!: string;

  @IsNotEmpty()
  @IsUUID()
  cellphone_id!: string;

  @ArrayNotEmpty()
  @IsArray({ each: true })
  @IsString({ each: true })
  //@Type(() => PedidoPorOrden)
  tutorial!: string[];
  @ArrayNotEmpty()
  @IsArray({ each: true })
  @IsString({ each: true })
  mercado!: string[];
}

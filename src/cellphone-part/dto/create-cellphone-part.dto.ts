import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
} from "class-validator";

export class CreateCellphonePartDto {
  @IsNotEmpty()
  @IsUUID()
  problem_name_id!: string;
  @IsNotEmpty()
  @IsUUID()
  cellphone_id!: string;
  @IsUrl()
  @IsNotEmpty()
  cellphone_part_purchase!: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

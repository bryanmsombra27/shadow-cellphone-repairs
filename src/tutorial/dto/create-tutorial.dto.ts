import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
} from "class-validator";

export class CreateTutorialDto {
  @IsNotEmpty()
  @IsUUID()
  problem_name_id!: string;
  @IsNotEmpty()
  @IsUUID()
  cellphone_id!: string;
  @IsUrl()
  @IsNotEmpty()
  tutorial!: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

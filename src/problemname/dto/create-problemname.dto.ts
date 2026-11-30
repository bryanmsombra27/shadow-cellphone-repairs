import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateProblemnameDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsOptional()
  @IsNotEmpty()
  description!: string;
}

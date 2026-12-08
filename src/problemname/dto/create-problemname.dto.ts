import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateProblemnameDto {
  @IsNotEmpty()
  @IsString()
  name!: string;

  @IsNotEmpty()
  @IsString()
  description!: string;
}

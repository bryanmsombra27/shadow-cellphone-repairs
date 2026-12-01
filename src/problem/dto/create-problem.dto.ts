import { IsEnum, IsNotEmpty, IsString, IsUUID } from "class-validator";
enum ProblemStatus {
  Pendiente = "Pendiente",
  "En reparación" = "En reparación",
  Reparado = "Reparado",
  Cancelado = "Cancelado",
}

export class CreateProblemDto {
  @IsNotEmpty()
  @IsUUID()
  problem_name_id!: string;

  @IsNotEmpty()
  @IsUUID()
  cellphone_id!: string;

  @IsNotEmpty()
  @IsString()
  user_comments!: string;

  @IsNotEmpty()
  @IsEnum(ProblemStatus, { always: true })
  status!: ProblemStatus;
}

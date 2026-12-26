import {
  defineContract,
  fullTextIndex,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

export const TutorialModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const Tutorial = model("Tutorial", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      problem_name_id: field.column(type.Uuid()),
      cellphone_id: field.column(type.Uuid()),
      tutorial: field.column(type.String()),
      notes: field.column(type.String()).optional(),
    },
  });

  return Tutorial;
};

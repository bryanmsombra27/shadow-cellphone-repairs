import {
  defineContract,
  fullTextIndex,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

export const CellphonePartModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const CellphonePart = model("CellphonePart", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      problem_name_id: field.column(type.Uuid()),
      cellphone_id: field.column(type.Uuid()),
      cellphone_part_purchase: field.column(type.String()),
      notes: field.column(type.String()).optional(),
    },
  });

  return CellphonePart;
};

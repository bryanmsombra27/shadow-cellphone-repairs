import {
  defineContract,
  fullTextIndex,
  now,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

export const CellphoneModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const Cellphone = model("Cellphone", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      brand_id: field.column(type.Uuid()),
      model_id: field.column(type.Uuid()),

      createdAt: field
        .column(type.DateTime())
        .default(now())
        .onCreate(gen.now()),
      updatedAt: field.column(type.temporal.UpdatedAt()),
    },
  });
  return Cellphone;
};

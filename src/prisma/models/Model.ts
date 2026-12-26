import {
  defineContract,
  fullTextIndex,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

export const ModelModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const Model = model("Model", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      name: field.column(type.String()),
    },
  }).sql(({ cols }) => ({
    indexes: [fullTextIndex(cols.name, { name: "model_searcb" })],
  }));

  return Model;
};

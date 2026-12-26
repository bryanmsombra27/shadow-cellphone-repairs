import {
  defineContract,
  fullTextIndex,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

export const ProblemNameModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const ProblemName = model("ProblemName", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      name: field.column(type.String()),
      description: field.column(type.String()),
    },
  }).sql(({ cols }) => ({
    indexes: [fullTextIndex(cols.name, { name: "problem_name_search" })],
  }));

  return ProblemName;
};

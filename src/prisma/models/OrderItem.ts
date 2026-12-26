import {
  defineContract,
  fullTextIndex,
  nativeEnum,
  now,
  pg,
} from "@prisma/orm-postgres/contract-builder";

export type ContractHelpers = Pick<
  Parameters<Parameters<typeof defineContract>[1]>[0],
  "field" | "gen" | "model" | "type"
>;

// Enum
const ProblemStatus = nativeEnum(
  "ProblemStatus",
  "Pendiente",
  "En reparación",
  "Reparado",
  "Cancelado",
);

export const OrderItemModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const OrderItem = model("OrderItem", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      problem_name_id: field.column(type.Uuid()),
      order_id: field.column(type.Uuid()),
      user_comments: field.column(type.String()).optional(),
      status: field.column(pg.enum(ProblemStatus)),
      fix_start: field
        .column(type.DateTime())
        .default(now())
        .onCreate(gen.now()),
      fix_end: field.column(type.temporal.UpdatedAt()),
    },
  });

  return OrderItem;
};

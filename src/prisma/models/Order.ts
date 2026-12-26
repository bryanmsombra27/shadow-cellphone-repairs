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
const CellphoneOrderStatus = nativeEnum(
  "CellphoneOrderStatus",
  "Pendiente",
  "En reparación",
  "Reparado",
  "Cancelado",
  "Entregado",
  "Pagado",
);
export const OrderModelDefinition = ({
  field,
  gen,
  model,
  type,
}: ContractHelpers) => {
  const Order = model("Order", {
    fields: {
      id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
      cellphone_id: field.column(type.Uuid()),
      user_comments: field.column(type.String()).optional(),
      status: field.column(pg.enum(CellphoneOrderStatus)),
      fix_price: field
        .column(type.Decimal({ precision: 12, scale: 2 }))
        .default("0"),

      fix_start: field
        .column(type.DateTime())
        .default(now())
        .onCreate(gen.now()),
      fix_end: field.column(type.temporal.UpdatedAt()),
    },
  });

  return Order;
};

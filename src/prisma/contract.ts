import {
  defineContract,
  fullTextIndex,
  nativeEnum,
  now,
  pg,
} from "@prisma/orm-postgres/contract-builder";
import { BrandModelDefinition } from "./models/Brand";
import { ModelModelDefinition } from "./models/Model";
import { ProblemNameModelDefinition } from "./models/ProblemName";
import { TutorialModelDefinition } from "./models/Tutorial";
import { CellphonePartModelDefinition } from "./CellphonePart";
import { CellphoneModelDefinition } from "./models/Cellphone";
import { OrderItemModelDefinition } from "./models/OrderItem";
import { OrderModelDefinition } from "./models/Order";

export const contract = defineContract(
  {},
  ({ field, model, rel, gen, type }) => {
    const Brand = BrandModelDefinition({
      type,
      field,
      gen,
      model,
    });

    const Model = ModelModelDefinition({
      type,
      field,
      gen,
      model,
    });
    const ProblemName = ProblemNameModelDefinition({
      type,
      field,
      gen,
      model,
    });
    const OrderItem = OrderItemModelDefinition({
      type,
      field,
      gen,
      model,
    });

    const Tutorial = TutorialModelDefinition({
      type,
      field,
      gen,
      model,
    });
    const CellphonePart = CellphonePartModelDefinition({
      type,
      field,
      gen,
      model,
    });
    const CellPhone = CellphoneModelDefinition({
      type,
      field,
      gen,
      model,
    });

    const Order = OrderModelDefinition({
      type,
      field,
      gen,
      model,
    });

    return {
      models: {
        Brand,
        Model,
        Order: Order.relations({
          problems: rel.hasMany(OrderItem, { by: "order_id" }),
          cellphone: rel.belongsTo(CellPhone, {
            from: "cellphone_id",
            to: "id",
          }),
        }),

        Cellphone: CellPhone.relations({
          orders: rel.hasMany(Order, { by: "cellphone_id" }),
          brand: rel
            .belongsTo(Brand, {
              from: "brand_id",
              to: "id",
            })
            .sql({
              fk: {
                name: "cellphone_brand_fkey",
              },
            }),
          model: rel
            .belongsTo(Model, {
              from: "model_id",
              to: "id",
            })
            .sql({
              fk: {
                name: "cellphone_model_fkey",
              },
            }),

          tutorials: rel.hasMany(Tutorial, {
            by: "cellphone_id",
          }),
          cellphone_parts: rel.hasMany(CellphonePart, {
            by: "cellphone_id",
          }),
        }),
        Tutorial: Tutorial.relations({
          phone: rel.belongsTo(CellPhone, {
            from: "cellphone_id",
            to: "id",
          }),

          problem: rel.belongsTo(ProblemName, {
            from: "problem_name_id",
            to: "id",
          }),
        }),
        CellphonePart: CellphonePart.relations({
          phone: rel.belongsTo(CellPhone, {
            from: "cellphone_id",
            to: "id",
          }),

          problem: rel.belongsTo(ProblemName, {
            from: "problem_name_id",
            to: "id",
          }),
        }),
      },
    };
  },
);

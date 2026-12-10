import {
  defineContract,
  fullTextIndex,
  nativeEnum,
  now,
  pg,
} from "@prisma/orm-postgres/contract-builder";

// Enum
const ProblemStatus = nativeEnum(
  "ProblemStatus",
  "Pendiente",
  "En reparación",
  "Reparado",
  "Cancelado",
);
const CellphoneOrderStatus = nativeEnum(
  "CellphoneOrderStatus",
  "Pendiente",
  "En reparación",
  "Reparado",
  "Cancelado",
  "Entregado",
  "Pagado",
);

export const contract = defineContract(
  {},
  ({ field, model, rel, gen, type }) => {
    const Brand = model("Brand", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        name: field.column(type.String()),
      },
    });
    const Model = model("Model", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        name: field.column(type.String()),
      },
    }).sql(({ cols }) => ({
      indexes: [fullTextIndex(cols.name, { name: "model_searcb" })],
    }));
    const ProblemName = model("ProblemName", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        name: field.column(type.String()),
        description: field.column(type.String()),
      },
    }).sql(({ cols }) => ({
      indexes: [fullTextIndex(cols.name, { name: "problem_name_searcb" })],
    }));
    const Problem = model("Problem", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        problem_name_id: field.column(type.Uuid()),
        cellphone_id: field.column(type.Uuid()),
        user_comments: field.column(type.String()).optional(),
        status: field.column(pg.enum(ProblemStatus)),
        fix_start: field
          .column(type.DateTime())
          .default(now())
          .onCreate(gen.now()),
        fix_end: field.column(type.temporal.UpdatedAt()),
      },
    });

    const Tutorial = model("Tutorial", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        problem_name_id: field.column(type.Uuid()),
        cellphone_id: field.column(type.Uuid()),
        tutorial: field.column(type.String()),
        notes: field.column(type.String()).optional(),
      },
    });
    const CellphonePart = model("CellphonePart", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        problem_name_id: field.column(type.Uuid()),
        cellphone_id: field.column(type.Uuid()),
        cellphone_part_purchase: field.column(type.String()),
        notes: field.column(type.String()).optional(),
      },
    });

    const CellPhone = model("Cellphone", {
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

    const CellPhoneOrder = model("CellPhoneOrder", {
      fields: {
        id: field.column(type.Uuid()).id().onCreate(gen.uuid(7)),
        cellphone_id: field.column(type.Uuid()),
        status: field.column(pg.enum(CellphoneOrderStatus)),
        repair_price: field.column(type.Decimal({ precision: 12, scale: 2 })),
        createdAt: field
          .column(type.DateTime())
          .default(now())
          .onCreate(gen.now()),
        updatedAt: field.column(type.temporal.UpdatedAt()),
      },
    });

    return {
      models: {
        Brand: Brand.sql(({ cols }) => ({
          indexes: [fullTextIndex(cols.name, { name: "brand_searcb" })],
        })),
        Model,
        ProblemName: ProblemName.relations({
          problems: rel.hasMany(Problem, {
            by: "problem_name_id",
          }),
        }),
        Problem: Problem.relations({
          problem: rel.belongsTo(ProblemName, {
            from: "problem_name_id",
            to: "id",
          }),
          cellPhone: rel.belongsTo(CellPhone, {
            from: "cellphone_id",
            to: "id",
          }),
        }),
        Cellphone: CellPhone.relations({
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
          problems: rel.hasMany(Problem, {
            by: "cellphone_id",
          }),

          tutorials: rel.hasMany(Tutorial, {
            by: "cellphone_id",
          }),
          cellphone_parts: rel.hasMany(CellphonePart, {
            by: "cellphone_id",
          }),
        }),

        CellPhoneOrder: CellPhoneOrder.relations({
          phone: rel
            .belongsTo(CellPhone, { from: "cellphone_id", to: "id" })
            .sql({
              fk: {
                name: "cellphoneorder_phone_fkey",
              },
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

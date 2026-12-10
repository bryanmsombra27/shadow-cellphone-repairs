import { db } from "./db.ts";

const brands = [
  { name: "HONOR" },
  { name: "Motorola" },
  { name: "Samsung" },
  { name: "realme" },
];

const models = [
  { name: "TFY-LX3" },
  { name: "One funsion +" },
  { name: "s20 FE (Fan Edition) 5G" },
  { name: "galaxy a03s" },
  { name: "g15" },
  { name: "note 50" },
];
const problemNames = [
  {
    name: "pantalla rota",
    description: "se estrello la pantalla del telefono",
  },
  {
    name: "el telefono se calienta",
    description: "al conectar el telefono y cargarlo tiende a calentarse",
  },
  {
    name: "telefono con agua",
    description: "el telefono se mojo y contiene agua en su interior",
  },
  {
    name: "bateria dañada",
    description: "la bateria no se encuentra en buen estado",
  },
];

let pendingSeed: Promise<void> | undefined;

async function runSeed(): Promise<void> {
  await db.orm.public.Brand.createAll(brands);
  await db.orm.public.Model.createAll(models);
}

export function seed(): Promise<void> {
  pendingSeed ??= runSeed().catch((error: unknown) => {
    pendingSeed = undefined;
    throw error;
  });
  return pendingSeed;
}

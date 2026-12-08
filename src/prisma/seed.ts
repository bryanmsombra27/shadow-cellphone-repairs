import { db } from "./db.ts";

const brands = [{ name: "HONOR" }, { name: "Motorola" }];

const models = [{ name: "TFY-LX3" }, { name: "One funsion +" }];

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

import { db, faultsTable, pool } from "@workspace/db";
import { faultSeedData } from "./fault-data";

async function seedFaults(): Promise<void> {
  const rows = faultSeedData.map((fault, index) => ({
    ...fault,
    sortOrder: index + 1,
  }));

  await Promise.all(
    rows.map((fault) =>
      db
        .insert(faultsTable)
        .values(fault)
        .onConflictDoUpdate({
          target: faultsTable.id,
          set: fault,
        }),
    ),
  );
}

try {
  await seedFaults();
  console.info(`Seeded ${faultSeedData.length} fault guides.`);
} finally {
  await pool.end();
}

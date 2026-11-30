import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "../index.js";
import { faultsTable, type FaultRecord } from "../schema/faults.js";

export interface FaultSearch {
  q?: string;
  category?: string;
  urgency?: string;
}

export interface FaultDataSource {
  list(filters: FaultSearch): Promise<FaultRecord[]>;
}

export class PostgresFaultDataSource implements FaultDataSource {
  async list(filters: FaultSearch): Promise<FaultRecord[]> {
    const conditions = [];

    if (filters.category) {
      conditions.push(eq(faultsTable.category, filters.category));
    }

    if (filters.urgency) {
      conditions.push(eq(faultsTable.urgency, filters.urgency as FaultRecord["urgency"]));
    }

    const words = filters.q?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
    if (words.length) {
      const searchableText = sql`lower(concat_ws(
        ' ',
        ${faultsTable.title},
        ${faultsTable.category},
        ${faultsTable.summary},
        array_to_string(${faultsTable.symptoms}, ' '),
        array_to_string(${faultsTable.causes}, ' '),
        array_to_string(${faultsTable.checks}, ' '),
        array_to_string(${faultsTable.aliases}, ' '),
        array_to_string(${faultsTable.codes}, ' ')
      ))`;

      conditions.push(
        ...words.map((word) => sql`${searchableText} like ${`%${word}%`}`),
      );
    }

    return db
      .select()
      .from(faultsTable)
      .where(and(...conditions))
      .orderBy(asc(faultsTable.sortOrder));
  }
}

export const faultDataSource: FaultDataSource = new PostgresFaultDataSource();

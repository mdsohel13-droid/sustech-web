import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

/**
 * Add 'datacenter' and 'it' to the services icon enum so Data-Center Solutions
 * and IT Solutions can be their own flagship service lines with dedicated
 * built-in icons (Server, Network).
 *
 * Additive enum values; idempotent. Down is a no-op (Postgres can't drop a single
 * enum value). Companion to the seed/apply change that adds the data-center and
 * it-solutions services; production runs with push:false, so the native enum
 * enum_services_icon must be extended by a migration before the CMS can persist
 * icon = "datacenter" | "it".
 */
export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_services_icon" ADD VALUE IF NOT EXISTS 'datacenter';
  `);
  await db.execute(sql`
    ALTER TYPE "public"."enum_services_icon" ADD VALUE IF NOT EXISTS 'it';
  `);
  payload.logger.info("Added 'datacenter' and 'it' to enum_services_icon.");
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info("No-op: enum values are not removed on rollback.");
}

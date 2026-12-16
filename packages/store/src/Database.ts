import * as SqliteClient from "@effect/sql-sqlite-node/SqliteClient"
import * as SqliteMigrator from "@effect/sql-sqlite-node/SqliteMigrator"
import * as Effect from "effect/Effect"
import type * as SqlClient from "effect/sql/SqlClient"

const migrations: Readonly<Record<`${number}_${string}`, Effect.Effect<void, unknown, SqlClient.SqlClient>>> = {}

export const layer = (filename: string) => SqliteClient.layer({ filename })

export const migrate = SqliteMigrator.run({ loader: SqliteMigrator.fromRecord(migrations) }).pipe(
  Effect.map((applied) => applied.map(([id, name]) => `${id}_${name}`))
)

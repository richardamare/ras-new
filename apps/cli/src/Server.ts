import { createServer } from "node:http"
import * as NodeHttpServer from "@effect/platform-node/NodeHttpServer"
import * as Database from "@ras/store/Database"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as HttpRouter from "effect/http/HttpRouter"
import * as Health from "./Health.ts"

const reportMigrations = (applied: ReadonlyArray<string>) =>
  applied.length === 0
    ? Effect.log("No pending migrations")
    : Effect.forEach(applied, (name) => Effect.log(`Applied migration ${name}`), { discard: true })

export const migrated = (database: string) =>
  Layer.effectDiscard(Effect.flatMap(Database.migrate, reportMigrations)).pipe(
    Layer.provideMerge(Database.layer(database))
  )

// The listener is built inside the migrated database, so nothing answers on the port until migrations succeed.
export const layer = (options: { readonly database: string; readonly port: number }) =>
  HttpRouter.serve(Health.routes).pipe(
    Layer.provideMerge(NodeHttpServer.layer(createServer, { port: options.port })),
    Layer.provide(migrated(options.database))
  )

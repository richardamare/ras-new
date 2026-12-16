import * as Fs from "node:fs"
import { assert, describe, it } from "@effect/vitest"
import * as Database from "@ras/store/Database"
import * as Effect from "effect/Effect"
import * as Exit from "effect/Exit"
import * as Ras from "./Ras.ts"

const uuidV7 = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

describe("ras serve", () => {
  it.live("creates the database and answers health with its instance ID", () =>
    Effect.gen(function* () {
      const database = yield* Ras.temporaryDatabase
      assert.isFalse(Fs.existsSync(database))
      const instance = yield* Effect.flatMap(Ras.start(database), Ras.health)
      assert.match(instance, uuidV7)
      assert.isTrue(Fs.existsSync(database))
    }).pipe(Effect.provide(Ras.services))
  )

  it.live("restarts on the same database with a new instance ID and nothing left to migrate", () =>
    Effect.gen(function* () {
      const database = yield* Ras.temporaryDatabase
      const first = yield* Effect.scoped(Effect.flatMap(Ras.start(database), Ras.health))
      const second = yield* Effect.scoped(Effect.flatMap(Ras.start(database), Ras.health))
      assert.notStrictEqual(second, first)
      const pending = yield* Database.migrate.pipe(Effect.provide(Database.layer(database)))
      assert.deepStrictEqual(pending, [])
    }).pipe(Effect.provide(Ras.services))
  )

  it.live("releases the server and the temporary database when the scope closes", () =>
    Effect.gen(function* () {
      const { database, client } = yield* Effect.scoped(
        Effect.gen(function* () {
          const file = yield* Ras.temporaryDatabase
          const started = yield* Ras.start(file)
          yield* Ras.health(started)
          return { database: file, client: started }
        })
      )
      assert.isFalse(Fs.existsSync(database))
      const exit = yield* Effect.exit(Ras.health(client))
      assert.isTrue(Exit.isFailure(exit))
    }).pipe(Effect.provide(Ras.services))
  )

  it.live("does not serve when the database cannot be migrated", () =>
    Effect.gen(function* () {
      const database = yield* Ras.temporaryDatabase
      Fs.writeFileSync(database, "not a database")
      const exit = yield* Effect.exit(Effect.scoped(Ras.start(database)))
      assert.isTrue(Exit.isFailure(exit))
    }).pipe(Effect.provide(Ras.services))
  )
})

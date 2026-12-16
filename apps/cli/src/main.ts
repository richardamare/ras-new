import * as NodeRuntime from "@effect/platform-node/NodeRuntime"
import * as NodeServices from "@effect/platform-node/NodeServices"
import * as Config from "effect/Config"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Command from "effect/cli/Command"
import * as Flag from "effect/cli/Flag"
import * as Server from "./Server.ts"

const database = Flag.String("database").pipe(
  Flag.withDescription("The SQLite file, created when missing."),
  Flag.withFallbackConfig(Config.String("RAS_DATABASE").pipe(Config.withDefault("ras.sqlite")))
)

const port = Flag.Int("port").pipe(
  Flag.withDescription("The port the HTTP API listens on."),
  Flag.withFallbackConfig(Config.Port("RAS_PORT").pipe(Config.withDefault(4000)))
)

const serve = Command.make("serve", { database, port }, (flags) => Layer.launch(Server.layer(flags))).pipe(
  Command.withDescription("Applies pending migrations, then serves the HTTP API.")
)

const migrate = Command.make("migrate", { database }, (flags) =>
  Effect.provide(Effect.void, Server.migrated(flags.database))
).pipe(Command.withDescription("Applies pending migrations and reports them."))

const ras = Command.make("ras").pipe(Command.withSubcommands([serve, migrate]))

Command.run(ras, { version: "0.0.0" }).pipe(Effect.provide(NodeServices.layer), NodeRuntime.runMain)

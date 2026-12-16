import * as NodeServices from "@effect/platform-node/NodeServices"
import * as Effect from "effect/Effect"
import * as FileSystem from "effect/FileSystem"
import * as Layer from "effect/Layer"
import * as Path from "effect/Path"
import * as Schema from "effect/Schema"
import * as FetchHttpClient from "effect/http/FetchHttpClient"
import type * as HttpClient from "effect/http/HttpClient"
import * as HttpClientResponse from "effect/http/HttpClientResponse"
import * as HttpServer from "effect/http/HttpServer"
import * as Server from "../src/Server.ts"

export const services = NodeServices.layer

export const temporaryDatabase = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  return path.join(yield* fs.makeTempDirectoryScoped({ prefix: "ras-" }), "ras.sqlite")
})

// The client reaches ras until the enclosing scope closes, which stops the server and closes the database.
export const start = (database: string) =>
  Layer.build(Server.layer({ database, port: 0 })).pipe(
    Effect.flatMap((context) =>
      HttpServer.makeTestClient.pipe(Effect.provide(context), Effect.provide(FetchHttpClient.layer))
    )
  )

const Health = Schema.Struct({ instance: Schema.String })

export const health = (client: HttpClient.HttpClient) =>
  client.get("/health").pipe(
    Effect.flatMap(HttpClientResponse.filterStatusOk),
    Effect.flatMap(HttpClientResponse.schemaBodyJson(Health)),
    Effect.map((body) => body.instance)
  )

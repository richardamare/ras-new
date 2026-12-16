import { randomUUIDv7 } from "node:crypto"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as HttpRouter from "effect/http/HttpRouter"
import * as HttpServerResponse from "effect/http/HttpServerResponse"

export const routes = Layer.unwrap(
  Effect.sync(() => {
    const instance = randomUUIDv7()
    return HttpRouter.add("GET", "/health", HttpServerResponse.json({ instance }))
  })
)

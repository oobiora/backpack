import { Effect, Console } from "effect";
import { ListBuckets } from "./ListBuckets.ts"
import { HttpApiGroup, HttpApi } from "effect/unstable/httpapi"; 
import { handler } from "./util/httpapi.ts"


// create an ObjectStore HttpApiGroup
export class ObjectStore extends HttpApiGroup
  .make("object-store")
  .add(ListBuckets) {}

// create the ObjectStoreApi
export class ObjectStoreApi extends HttpApi
  .make("object-store-api")
  .add(ObjectStore) {}

// const main = Effect.fn("main-function")(*function ({ payload: S.String }) {}, Effect.orDie)
const program = Console.log("Hello, World!")

Effect.runSync(program)


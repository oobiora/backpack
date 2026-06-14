import { Schema as S } from "effect"
import { HttpApiEndpoint } from "effect/unstable/httpapi"

export const ListBuckets = HttpApiEndpoint.get("listbuckets", "/listbuckets", {
  payload: {
    id: S.String,
  },
});

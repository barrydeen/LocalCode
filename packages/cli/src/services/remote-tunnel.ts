export * as RemoteTunnel from "./remote-tunnel"

import { Effect } from "effect"

// Remote internet tunneling (OpenTunnel) is disabled in LocalCode.
export const run = Effect.fnUntraced(function* (_input: {
  readonly route: string
  readonly target: string
  readonly onURL: (url: string | undefined) => void
}) {
  return undefined
})

export const ensure = Effect.fnUntraced(function* () {
  return yield* Effect.fail(new Error("Remote access tunneling is disabled in LocalCode."))
})

export const hostname = Effect.fnUntraced(function* (_route: string) {
  return undefined as string | undefined
})

import { createHash } from "node:crypto"
import path from "path"
import { Context, Effect, Layer } from "effect"
import { HttpClient } from "effect/http"
import { ChildProcessSpawner } from "effect/process/ChildProcessSpawner"
import { CrossSpawnSpawner } from "@opencode/util/cross-spawn-spawner"
import { makeGlobalNode } from "@opencode/util/effect/app-node"
import { httpClient } from "@opencode/util/effect/app-node-platform"
import { FSUtil } from "@opencode/util/fs-util"
import { Global } from "@opencode/util/global"
import { which } from "../util/which.js"

export namespace RipgrepBinary {
  interface Interface {
    readonly filepath: Effect.Effect<string, Error>
  }

  export class Service extends Context.Service<Service, Interface>()("@opencode/RipgrepBinary") {}

  const layer = Layer.effect(
    Service,
    Effect.gen(function* () {
      const fs = yield* FSUtil.Service
      yield* HttpClient.HttpClient
      yield* ChildProcessSpawner
      const global = yield* Global.Service
      const findExecutable = (name: string) => which(name, undefined, global.bin)

      return Service.of({
        filepath: yield* Effect.cached(
          Effect.gen(function* () {
            const system = yield* Effect.sync(() => findExecutable(process.platform === "win32" ? "rg.exe" : "rg"))
            if (system && (yield* fs.isFile(system).pipe(Effect.orDie))) return system

            const target = path.join(global.bin, `rg${process.platform === "win32" ? ".exe" : ""}`)
            if (yield* fs.isFile(target).pipe(Effect.orDie)) return target

            // Automatic ripgrep binary downloads from GitHub are disabled in LocalCode.
            throw new Error("ripgrep (rg) was not found on PATH. Install ripgrep locally to use search tools.")
          }),
        ),
      })
    }),
  )

  export function verify(bytes: Uint8Array, filename: string, expected: string) {
    const actual = createHash("sha256").update(bytes).digest("hex")
    if (actual !== expected)
      throw new Error(`ripgrep download ${filename} failed SHA-256 verification: expected ${expected}, got ${actual}`)
  }

  export const node = makeGlobalNode({
    service: Service,
    layer: layer,
    deps: [FSUtil.node, Global.node, httpClient, CrossSpawnSpawner.node],
  })
}

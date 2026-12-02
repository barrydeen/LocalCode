import pkg from "../../../package.json"

export function desktopVersion() {
  return import.meta.env.OPENCODE_VERSION ?? pkg.version
}

// Telemetry and crash reporting are disabled in LocalCode.
export async function initializeSentry(_version: string) {}

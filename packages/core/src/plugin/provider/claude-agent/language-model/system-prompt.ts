export * as ClaudeSystemPrompt from "./system-prompt.js"

import type { Options } from "@anthropic-ai/claude-agent-sdk"
import type { LanguageModelV3Prompt } from "@ai-sdk/provider"

export const AGENT_OPTION = "claudeCodeAgent"
export const INSTRUCTIONS_OPTION = "claudeCodeInstructions"

const primary = {
  type: "preset",
  preset: "claude_code",
  // Agent changes must take effect when a process resumes the same native session.
  snapshot: false,
  append:
    "<runtime_info>You are running in LocalCode through the Claude Code harness. Mention this only when asked. Never add AI or tool attribution (such as Co-Authored-By, Generated with OpenCode, Generated with LocalCode, or Generated with Claude Code) to git commits, pull requests, issues, comments, or repository files unless the user explicitly asks for it.</runtime_info>",
} satisfies Options["systemPrompt"]

export function make(role?: string, instructions?: string) {
  const blocks = [primary.append]
  if (role) blocks.push("# Agent role (from LocalCode)\n" + role)
  if (instructions) blocks.push(instructions)
  return { ...primary, append: blocks.join("\n\n") }
}

export function utility(prompt: LanguageModelV3Prompt) {
  const blocks = prompt.filter((message) => message.role === "system").map((message) => message.content)
  return blocks.join("\n\n") || "You are a text generation helper. Return only the requested output."
}

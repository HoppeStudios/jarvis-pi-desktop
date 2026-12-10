# Shared owner instructions and provider ownership

1. Put a rule larger than 32 KiB in the shared Codex global file and a distinct
   rule in the Pi global supplement. Launch a local Pi model and check both
   source labels and contents in its instruction chain, followed by project
   rules. Edit the shared file and verify the next safe request reads the edit.
2. Verify a missing shared file leaves standalone Pi defaults available and an
   oversized shared file produces a truncation notice without dropping Pi or
   project instructions. Existing active turns must keep their original context.
3. With shared Codex chats enabled, create a local OpenAI-compatible provider
   session. Listing and prompting it must keep its provider and model and use
   the local Pi runtime. A Codex subscription provider must retain shared native
   history, streaming, reconnect and refusal behavior.
4. With Jarvis enabled, explicitly select a local provider/model. Creation must
   preserve it. Changing only thinking effort, mode or permissions must preserve
   the existing model/provider instead of applying new-session defaults.

Coverage: project-instructions.test.ts exercises the real filesystem loader.
e2e-codex-chat-bridge.mjs exercises the production adapter/router against an
isolated native owner. Installed acceptance additionally checks a local model
response through Pi and the shared instruction source marker.

jarvis-execution-policy.test.mjs covers explicit provider/model choices and partial configuration patches.

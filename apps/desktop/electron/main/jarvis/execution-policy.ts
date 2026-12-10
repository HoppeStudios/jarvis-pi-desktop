/** Jarvis changes effort, never silently substitutes a different coding model. */
export function jarvisSessionPolicy<T extends Record<string, unknown>>(input: T, defaults: {
  jarvisEnabled?: boolean; defaultProviderId?: string;
}, creating = true): T {
  if (!defaults.jarvisEnabled || !creating) return input;
  // Jarvis supplies defaults, while a user's chosen provider/model wins.
  if ((typeof input.modelId === "string" && input.modelId !== "gpt-6.1-sol") ||
      (typeof input.providerId === "string" && input.providerId !== defaults.defaultProviderId)) return input;
  return { ...input,
    ...(creating ? { providerId: input.providerId ?? defaults.defaultProviderId } : {}),
    ...(creating && input.thinkingLevel === undefined ? { thinkingLevel: "medium" } : {}),
    modelId: "gpt-6.1-sol", fastMode: true };
}

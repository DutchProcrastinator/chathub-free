// chathub-free: all features are unlocked, no license check.
export function usePremium() {
  return {
    activated: true as boolean | undefined,
    isLoading: false,
    error: undefined as string | undefined,
  }
}

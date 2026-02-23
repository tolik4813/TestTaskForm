export function generateItemId(): string {
    return crypto.randomUUID?.() ?? `item-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }
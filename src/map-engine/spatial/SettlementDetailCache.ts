import type { SettlementDetail } from "../detailGenerator";

export class SettlementDetailCache {
  private readonly entries = new Map<string, SettlementDetail>();

  constructor(private readonly maxEntries = 48) {}

  get(key: string): SettlementDetail | undefined {
    const value = this.entries.get(key);
    if (!value) return undefined;
    this.entries.delete(key);
    this.entries.set(key, value);
    return value;
  }

  set(key: string, value: SettlementDetail): void {
    this.entries.delete(key);
    this.entries.set(key, value);
    while (this.entries.size > this.maxEntries) this.entries.delete(this.entries.keys().next().value as string);
  }

  has(key: string): boolean {
    return this.entries.has(key);
  }

  clear(): void {
    this.entries.clear();
  }

  get size(): number {
    return this.entries.size;
  }
}


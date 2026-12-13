import type { AzgaarSettlement } from "./azgaar/types";
import { makeSettlementDetail, type SettlementDetail, type SettlementGenerationContext } from "./detailGenerator";

interface DetailRequest {
  id: string;
  key: string;
  settlement: AzgaarSettlement;
  seed: number;
  context: SettlementGenerationContext;
  priority: number;
  resolve: (detail: SettlementDetail) => void;
  reject: (error: Error) => void;
}

interface WorkerResponse {
  id: string;
  detail?: SettlementDetail;
  error?: string;
}

export class SettlementDetailWorkerClient {
  private readonly worker: Worker | null;
  private readonly queue: DetailRequest[] = [];
  private readonly pending = new Map<string, DetailRequest>();
  private active = false;
  private sequence = 0;

  constructor() {
    try {
      this.worker = new Worker(new URL("./settlementDetail.worker.ts", import.meta.url), { type: "module" });
      this.worker.onmessage = (event: MessageEvent<WorkerResponse>) => this.finish(event.data);
      this.worker.onerror = () => this.fallbackAll();
    } catch {
      this.worker = null;
    }
  }

  request(key: string, settlement: AzgaarSettlement, seed: number, context: SettlementGenerationContext, priority: number): Promise<SettlementDetail> {
    return new Promise((resolve, reject) => {
      const request: DetailRequest = { id: `detail-${++this.sequence}`, key, settlement, seed, context, priority, resolve, reject };
      this.queue.push(request);
      this.queue.sort((left, right) => left.priority - right.priority);
      this.pump();
    });
  }

  cancel(): void {
    for (const request of this.queue) request.reject(new Error("Settlement detail request cancelled"));
    this.queue.length = 0;
    for (const request of this.pending.values()) request.reject(new Error("Settlement detail request cancelled"));
    this.pending.clear();
    this.active = false;
  }

  dispose(): void {
    this.cancel();
    this.worker?.terminate();
  }

  private pump(): void {
    if (this.active || !this.queue.length) return;
    const request = this.queue.shift();
    if (!request) return;
    this.active = true;
    this.pending.set(request.id, request);
    if (this.worker) {
      this.worker.postMessage({ id: request.id, settlement: request.settlement, seed: request.seed, context: request.context });
      return;
    }
    queueMicrotask(() => {
      try {
        this.finish({ id: request.id, detail: makeSettlementDetail(request.settlement, request.seed, request.context) });
      } catch (error) {
        this.finish({ id: request.id, error: error instanceof Error ? error.message : "Settlement detail generation failed" });
      }
    });
  }

  private finish(response: WorkerResponse): void {
    const request = this.pending.get(response.id);
    if (!request) return;
    this.pending.delete(response.id);
    this.active = false;
    if (response.detail) request.resolve(response.detail);
    else request.reject(new Error(response.error ?? "Settlement detail generation failed"));
    this.pump();
  }

  private fallbackAll(): void {
    const requests = [...this.pending.values(), ...this.queue];
    this.pending.clear();
    this.queue.length = 0;
    this.active = false;
    for (const request of requests) {
      try {
        request.resolve(makeSettlementDetail(request.settlement, request.seed, request.context));
      } catch (error) {
        request.reject(error instanceof Error ? error : new Error("Settlement detail generation failed"));
      }
    }
  }
}


import { makeSettlementDetail, type SettlementGenerationContext } from "./detailGenerator";
import type { AzgaarSettlement } from "./azgaar/types";

interface DetailRequest {
  id: string;
  settlement: AzgaarSettlement;
  seed: number;
  context: SettlementGenerationContext;
}

self.onmessage = (event: MessageEvent<DetailRequest>) => {
  const { id, settlement, seed, context } = event.data;
  try {
    const detail = makeSettlementDetail(settlement, seed, context);
    self.postMessage({ id, detail });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : "Settlement detail generation failed" });
  }
};


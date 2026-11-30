import { getSttProviderName } from "../config";
import { BrowserProvider } from "./browser";
import type { SttProvider } from "./types";
import { WisprFlowProvider } from "./wispr";

export function getSttProvider(): SttProvider {
  if (getSttProviderName() === "browser") {
    return new BrowserProvider();
  }
  return new WisprFlowProvider();
}

export type { SttAudioInput, SttProvider, SttResult } from "./types";
export { WisprFlowProvider } from "./wispr";
export { BrowserProvider } from "./browser";

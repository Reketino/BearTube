import { BLOCKING_RULESETS } from "../rules/rulesets";
import type { BlockingState } from "../types/blocking";

export async function updateBlockingRules(
    state: BlockingState): Promise<void> {
    try {
        const currentlyEnabled =
        await chrome.declarativeNetRequest.getEnabledRulesets();
    }
}
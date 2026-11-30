import { BLOCKING_RULESETS } from "../rules/rulesets";
import type { BlockingState } from "../types/blocking";

export async function updateBlockingRules(
    state: BlockingState): Promise<void> {
    try {
        const currentlyEnabled =
        await chrome.declarativeNetRequest.getEnabledRulesets();

        const shouldEnable = BLOCKING_RULESETS
        .filter((ruleset) => state[ruleset.category])
        .map((ruleset) => ruleset.id);

        const shouldDisable = BLOCKING_RULESETS
        .filter((ruleset) => !state[ruleset.category])
        .map((ruleset) => ruleset.id);

        const enableRulesetIds = shouldEnable.filter(
            (id) => !currentlyEnabled.includes(id),
        );

        const disableRulesetIds = shouldDisable.filter(
            (id) => currentlyEnabled.includes(id),
        );

        if (
            enableRulesetIds.length === 0 &&
            disableRulesetIds.length === 0
        ) {
            return;
        }

        await chrome.declarativeNetRequest.updateEnabledRulesets({
            enableRulesetIds,
            disableRulesetIds,
        });
    } catch (error) {
        console.error("[BearTube] Failed to update blocking rules:", error);
    };
}
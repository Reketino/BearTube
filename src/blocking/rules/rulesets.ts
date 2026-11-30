import type { BlockingRuleset as BlockingRulesetType } from "../types/blocking";

export const BlockingRuleset: BlockingRulesetType[] = [
    {
        id: "ads",
        category: "ads",
        description: "Blocks advertising network requests",
        enabledByDefault: false,
    },
    {
        id: "trackers",
        category: "trackers",
        description: "Blocks tracking and analytics requests",
        enabledByDefault: false,
    },
    {
        id: "youtube",
        category: "youtube",
        description: "YouTube-specific network filtering",
        enabledByDefault: false,
    },
];
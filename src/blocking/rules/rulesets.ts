import type { BlockingRuleset } from "../types/blocking";

export const Blocking_Ruleset: BlockingRuleset[] = [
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

export const RULESET_IDS = Blocking_Ruleset.map(
    (ruleset) => ruleset.id,
);

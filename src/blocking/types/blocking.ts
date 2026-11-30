export type BlockingCategory = "ads" | "trackers" | "youtube";

export interface BlockingRuleset {
  id: string;
  category: BlockingCategory;
  description: string;
  enabledByDefault: boolean;
}

export interface BlockingState {
  ads: boolean;
  trackers: boolean;
  youtube: boolean;
}

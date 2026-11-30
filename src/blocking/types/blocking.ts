export type BlockingCategory = "ads" | "tracker" | "youtube";

export interface BlockingRuleset {
    id: string;
    category: BlockingCategory;
    description: string;
    enabledByDefault: boolean;
}
import { getSettings } from "../storage/settings";
import { updateBlockingRules } from "../blocking/engine/rulesManager";
import { debug } from "../utils/debug";

async function updateBlocking(): Promise<void> {
  try {
    const settings = await getSettings();

    const blockingState = {
      ads: settings.enabled && settings.blockAds,
      trackers: false,
      youtube: false,
    };

    await updateBlockingRules(blockingState);

    debug("Blocking state updated:", blockingState);
  } catch (error) {
    console.error("[BearTube] Failed to update blocking state:", error);
  }
}

function initialize(): void {
  debug("🐻 BearTube background initializing");

  void updateBlocking();

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "sync") {
      return;
    }

    if (!changes.enabled && !changes.blockAds) {
      return;
    }

    debug("Block Ads setting changed");

    void updateAdBlocking();
  });
}

initialize();

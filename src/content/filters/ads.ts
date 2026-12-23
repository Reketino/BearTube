const STYLE_ID = "beartube-ad-filter";

const AD_SELECTORS = [
  "ytd-ad-slot-renderer",
  "ytd-in-feed-ad-layout-renderer",
  "ytd-promoted-sparkles-web-renderer",
  "ytd-display-ad-renderer",
  "ytd-promoted-video-renderer",
  "#masthead-ad",
  "#player-ads",

  ".ytp-ad-overlay-container",
  ".ytp-ad-player-overlay",
  ".ytp-ad-player-overlay-layout",
  ".ytp-ad-image-overlay",
  "ytp-ad-text-overlay",
  ".ytp-ad-message-container",
  ".ytp-ad-action-interstitial",
].join(",\n");

export function filterAds(enabled: boolean): void {
  const existingStyle = document.getElementById(STYLE_ID);

  if (!enabled) {
    existingStyle?.remove();
    return;
  }

  if (existingStyle) {
    return;
  }

  const style = document.createElement("style");

  style.id = STYLE_ID;
  style.textContent = `
    ${AD_SELECTORS} {
      display: none !important;
    }
  `;

  (document.head ?? document.documentElement).appendChild(style);
}

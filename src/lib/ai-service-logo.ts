import logos from "../data/ai-logo-sources.json";

// Dots and Duet use their parent service's mark alongside the full product name.
export function serviceLogo(id: string) {
  const brand = id === "dots" ? "chatgpt" : id === "duet" ? "claude" : id;
  return logos.find(logo => logo.id === brand);
}

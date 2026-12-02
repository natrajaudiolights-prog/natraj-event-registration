export const campaigns = [
  {
    id: "reel01",
    name: "Instagram Reel 01",
    platform: "Instagram",
    medium: "Organic Reel",
  },
  {
    id: "reel02",
    name: "Instagram Reel 02",
    platform: "Instagram",
    medium: "Organic Reel",
  },
  {
    id: "reel03",
    name: "Instagram Reel 03",
    platform: "Instagram",
    medium: "Organic Reel",
  },
  {
    id: "facebook_ads",
    name: "Facebook Ads",
    platform: "Facebook",
    medium: "Paid Advertising",
  },
  {
    id: "instagram_ads",
    name: "Instagram Ads",
    platform: "Instagram",
    medium: "Paid Advertising",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Marketing",
    platform: "WhatsApp",
    medium: "Direct Marketing",
  },
  {
    id: "banner_qr",
    name: "Printed Banner QR",
    platform: "Offline",
    medium: "QR Marketing",
  },
  {
    id: "instagram_organic",
    name: "Organic Instagram",
    platform: "Instagram",
    medium: "Organic Marketing",
  },
  {
    id: "direct",
    name: "Direct Website",
    platform: "Website",
    medium: "Direct Traffic",
  },
] as const;

export function normalizeCampaignSource(
  value: unknown
): string {

  if (typeof value !== "string") {
    return "direct";
  }

  const source = value.trim().toLowerCase();

  return campaigns.some(
    (campaign) => campaign.id === source
  )
    ? source
    : "direct";
}
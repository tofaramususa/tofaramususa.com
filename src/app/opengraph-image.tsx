import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Tofara Mususa, software engineer";

export default function Image() {
  return ogImage("AI • Full-stack • Infrastructure", "tofaramususa.com");
}

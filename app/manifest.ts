import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hsbna Allah", short_name: "Hsbna Allah", start_url: `${base}/`, display: "standalone",
    background_color: "#08050d", theme_color: "#08050d",
    icons: [{ src: `${base}/icon.png`, sizes: "512x512", type: "image/png" }],
  };
}

import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fandom Trivia", short_name: "Trivia", start_url: "/", display: "standalone",
    background_color: "#08050d", theme_color: "#08050d",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}

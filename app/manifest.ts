import type { MetadataRoute } from "next";
import { personal } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personal.name} — Portfolio`,
    short_name: personal.name,
    description: "Full Stack Developer & AI Developer Portfolio",
    start_url: "/",
    display: "standalone",
    background_color: "#05050b",
    theme_color: "#0a0a14",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Flores Amarillas",
    short_name: "Flores",
    description:
      "Un jardín interactivo de flores amarillas con luciérnagas, mariposas y dedicatorias compartibles.",
    lang: "es",
    start_url: ".",
    scope: ".",
    display: "standalone",
    orientation: "portrait",
    background_color: "#060a14",
    theme_color: "#060a14",
    categories: ["entertainment", "lifestyle"],
    icons: [
      {
        src: "icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

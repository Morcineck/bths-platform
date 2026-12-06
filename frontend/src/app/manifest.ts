import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beat Trips",
    short_name: "Beat Trips",
    description: "Sua viagem com a Beat Trips: agenda, quarto, traslados e check-in.",
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#07060e",
    theme_color: "#07060e",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

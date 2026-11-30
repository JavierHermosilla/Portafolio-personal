import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/perfil";
import { hendaFlux } from "@/data/proyectos";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", hendaFlux.caso].map((path) => ({ url: new URL(path, siteUrl).href }));
}

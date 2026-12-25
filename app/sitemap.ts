import type { MetadataRoute } from "next";

import { NOTAVA_ORIGIN, publicContentPaths } from "@/lib/public-site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicContentPaths.map((path) => ({ url: new URL(path, NOTAVA_ORIGIN).href }));
}

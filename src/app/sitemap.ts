import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-url";
import { getPublishedArticles } from "@/lib/content";
import { getUncleTedColumns } from "@/lib/uncle-ted";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const [articles, columns] = await Promise.all([getPublishedArticles(), getUncleTedColumns()]);
 return [ ...["/", "/about", "/articles", "/archive", "/ted-talk", "/conservation", "/contact", "/privacy"].map(path => ({url:absoluteUrl(path)})), ...articles.filter(a=>a.content?.trim()).map(a=>({url:absoluteUrl(`/articles/${a.slug}`)})), ...columns.map(c=>({url:absoluteUrl(`/ted-talk/${c.slug}`)})) ];
}

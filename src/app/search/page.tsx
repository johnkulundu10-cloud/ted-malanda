import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { getPublishedArticles } from "@/lib/content";
import { getUncleTedColumns } from "@/lib/uncle-ted";
import { SearchClient } from "./SearchClient";

export const metadata = { title: "Search", description: "Search writing and Ted Talk columns by Ted Malanda.", robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const [articles,columns] = await Promise.all([getPublishedArticles(),getUncleTedColumns()]);
  return <><SiteHeader /><SearchClient articles={articles} columns={columns} initialQuery={q} /><SiteFooter /></>;
}

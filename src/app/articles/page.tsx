import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { bypassImageOptimizer } from "@/lib/images";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { getPublishedArticles, getPublishedCategories } from "@/lib/content";
import { ArticlesList } from "./ArticlesList";
import styles from "./page.module.css";


export const metadata = pageMetadata("/articles", "Writing, Humour & Commentary", "Explore Ted Malanda’s Kenyan stories, humour, satire and public affairs commentary.");
export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ category?: string; view?: string }> }) {
  const query = await searchParams;
  const [articles, categories] = await Promise.all([getPublishedArticles(), getPublishedCategories()]);
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const listOnly = query.view === "list" || Boolean(query.category);
  return <>
    <SiteHeader />
    <main className={styles.main}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>WRITING</p>
        <h1>The writing.</h1>
        <p>Stories, commentary and observations about public life, culture and the curious business of being Kenyan.</p>
      </header>
      {!listOnly && featured ? <section className={styles.featured}>
        <div><p className={styles.eyebrow}>FEATURED</p><h2><Link href={`/articles/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.excerpt}</p><Link className={styles.read} href={`/articles/${featured.slug}`}>Read article <ArrowRight size={16} /></Link></div>
        {featured.image ? <div className={styles.featureImage}><Image src={featured.image} alt={featured.imageAlt??""} fill sizes="(max-width: 700px) 100vw, 35vw" priority unoptimized={bypassImageOptimizer(featured.image)}/></div> : null}
      </section> : null}
      <ArticlesList articles={articles} categories={categories.map((category) => category.name)} initialCategory={query.category} />
    </main>
    <SiteFooter />
  </>;
}

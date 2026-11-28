"use client";

import { CompactSelect } from "@/components/editorial/CompactSelect";
import Image from "next/image";
import { bypassImageOptimizer } from "@/lib/images";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/data/articles";
import styles from "./page.module.css";

export function ArchiveList({ articles, categories: categoryNames }: { articles: Article[]; categories: string[] }) {
  const categories = ["All", ...categoryNames];
  const [category, setCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const [year,setYear]=useState("All");
  const years=[...new Set(articles.map(a=>a.year).filter(Boolean))].sort().reverse();
  const filtered=articles.filter(a=>(category==="All"||a.category===category)&&(year==="All"||a.year===year));
  const visible = filtered.slice(0, visibleCount);

  function chooseCategory(nextCategory: string) {
    setCategory(nextCategory);
    setVisibleCount(12);
  }

  return <section className={styles.archive} aria-label="Archived articles">
    <div className={styles.filter} role="group" aria-label="Filter archive by category">
      <span>Filter by</span>
      <div>{categories.map((item) => <button className={category === item ? styles.active : ""} type="button" onClick={() => chooseCategory(item)} key={item}>{item}</button>)}</div>
    </div>
    <CompactSelect id="archive-year" label="Publication year" value={year} options={[{value:"All",label:"All years"},...years.map(y=>({value:y,label:y}))]} onChange={v=>{setYear(v);setVisibleCount(12);}}/>
    {!filtered.length&&<p>No stories match these filters.</p>}
    <div className={styles.list}>{visible.map((article) => {

      return <article className={styles.row} key={article.slug}>
        {article.image && <Link className={styles.image} href={`/articles/${article.slug}`} aria-label={`Read ${article.title}`}><Image src={article.image} alt={article.imageAlt ?? ""} fill sizes="(max-width: 700px) 100vw, 260px" unoptimized={bypassImageOptimizer(article.image)} /></Link>}
        <div className={styles.copy}><p>{article.category}<span>{article.date}</span></p><h2><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2><div>{article.excerpt}</div><Link className={styles.read} href={`/articles/${article.slug}`}>Read article →</Link></div>
      </article>;
    })}</div>
    {visibleCount < filtered.length ? <button className={styles.more} type="button" onClick={() => setVisibleCount((count) => count + 12)}>Load more articles</button> : null}
  </section>;
}

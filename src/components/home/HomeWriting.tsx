"use client";
import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { useReadArticles } from "@/lib/read-history";
import { bypassImageOptimizer } from "@/lib/images";
import styles from "@/app/personal.module.css";

export function HomeWriting({articles,section}:{articles:Article[];section:"latest"|"archive"}) {
  const read = useReadArticles();
  const unread = articles.filter(a => !read.has(a.slug));
  const pool = unread.length ? unread : articles;
  const lead = pool[0];
  const archiveLead = pool.find(a=>a.slug!==lead?.slug && a.archived && a.featured)
    ?? pool.find(a=>a.slug!==lead?.slug && a.archived)
    ?? pool.find(a=>a.slug!==lead?.slug);
  const latest = [lead, ...pool.filter(a=>a.slug!==lead?.slug && a.slug!==archiveLead?.slug)].filter((a):a is Article=>Boolean(a)).slice(0,3);
  const used = new Set(latest.map(a=>a.slug));
  const archive = [archiveLead, ...pool.filter(a=>a.archived && a.slug!==archiveLead?.slug && !used.has(a.slug))].filter((a):a is Article=>Boolean(a)).slice(0,4);
  if(section === "latest") return (
<section className={styles.section}><div className={styles.heading}><h2>Latest from my desk</h2><Link href="/articles">All writing →</Link></div>{latest.length?<div className={styles.grid}>{latest.map(a=><article className={styles.card} key={a.slug}>{a.image&&<Link href={`/articles/${a.slug}`} className={styles.photo}><Image src={a.image} alt={a.imageAlt??""} fill sizes="(max-width:760px) 100vw, 33vw" unoptimized={bypassImageOptimizer(a.image)}/></Link>}<p className={styles.kicker}>{a.category}</p><h3><Link href={`/articles/${a.slug}`}>{a.title}</Link></h3><small>{a.date}</small><p>{a.excerpt}</p></article>)}</div>:<p>New writing will appear here when published. Explore the archive in the meantime.</p>}</section>
  );
  return (
<section className={styles.section}><div className={styles.heading}><h2>Some stories never grow old.</h2><Link href="/archive">Browse archive →</Link></div><ul className={styles.rows}>{archive.map(a=><li key={a.slug}><Link href={`/articles/${a.slug}`}>{a.title}</Link><small>{a.date}</small></li>)}</ul>{!archive.length&&<p>Browse the collection for earlier writing.</p>}</section>
  );
}

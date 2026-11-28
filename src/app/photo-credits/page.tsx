import { SiteHeader } from "@/components/site-header/SiteHeader";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { photos } from "@/components/editorial/EditorialPhoto";
import { pageMetadata } from "@/lib/seo";
import styles from "../personal.module.css";
export const metadata = pageMetadata("/photo-credits", "Photo credits", "Photography credits and licensing information.");
export default function PhotoCredits(){return <><SiteHeader/><main className={styles.main}><section className={styles.intro}><h1>Photo credits</h1><p>Editorial photographs are credited below. Images are cropped for display.</p></section><section className={styles.section}>{Object.values(photos).map(p=><article key={p.file} className={styles.card}><h2>{p.alt}</h2><p><a href={`https://commons.wikimedia.org/wiki/File:${p.file}`}>{p.author} / Wikimedia Commons</a> · <a href={`https://creativecommons.org/licenses/${p.code}/4.0/`}>{p.license}</a></p></article>)}</section></main><SiteFooter/></>}

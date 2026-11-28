import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { getUncleTedColumns } from "@/lib/uncle-ted";
import styles from "./ted-talk.module.css";


export const metadata = pageMetadata("/ted-talk", "Ted Talk – Life & Relationships", "Reader dilemmas and Uncle Ted’s witty advice on life and relationships.", "/images/social/ted-talk-default-v2.png");
export default async function Page() {
  const columns=await getUncleTedColumns();
  return <><SiteHeader/><main className={styles.main}><header className={styles.masthead}><Image src="/images/ted-cartoon.webp" alt="Uncle Ted cartoon" width={150} height={150}/><div><p>WITH UNCLE TED</p><h1>Ted Talk</h1><span>Readers bring the trouble. Uncle Ted supplies the brutally honest answer.</span></div></header><section className={styles.grid}>{columns.map((column)=><article key={column.id}><p>{column.date}</p><h2><Link href={`/ted-talk/${column.slug}`}>{column.title}</Link></h2><div>{column.teaser||column.letter.replace(/<[^>]+>/g," ").slice(0,180)}</div><Link className={styles.read} href={`/ted-talk/${column.slug}`}>Read Ted Talk →</Link></article>)}</section>{!columns.length?<p>No Ted Talk columns have been published yet.</p>:null}</main><SiteFooter/></>;
}

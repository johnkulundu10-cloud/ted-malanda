import Link from "next/link";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import styles from "./not-found.module.css";

export default function NotFound() {
  return <><SiteHeader /><main className={styles.main}><p>404</p><h1>Well, this is awkward.</h1><div>The page appears to have wandered off. Try the archive or head back home.</div><nav><Link href="/">Return home</Link><Link href="/search">Search articles</Link></nav></main><SiteFooter /></>;
}

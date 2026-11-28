import Image from "next/image";
import styles from "./editorial.module.css";
export function FacebookCTA(){return <aside className={styles.facebook}><Image src="/images/ted-cartoon.webp" alt="" width={76} height={76}/><div><h2>There’s always another story.</h2><p>Join Ted on Facebook for fresh observations, good humour and conversations beyond the column.</p><a href="https://www.facebook.com/ted.malanda/" target="_blank" rel="noreferrer"><span aria-hidden="true" style={{fontWeight:900,fontSize:"1.15rem"}}>f</span> Follow Ted on Facebook ↗</a></div></aside>}

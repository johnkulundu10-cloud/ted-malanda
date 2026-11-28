import { pageMetadata } from "@/lib/seo";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import styles from "../personal.module.css";
export const metadata = pageMetadata("/contact", "Contact", "Connect with Ted Malanda for writing, editorial and conservation communication enquiries.");
export default function Contact(){return <><SiteHeader/><main className={styles.main}><section className={styles.intro}><p className={styles.kicker}>Get in touch</p><h1>Let’s talk.</h1><p>For writing, editorial and conservation communication enquiries, or to join the conversation, connect with Ted through Facebook.</p><a className={styles.button} href="https://www.facebook.com/ted.malanda/" target="_blank" rel="noreferrer">Connect on Facebook →</a></section></main><SiteFooter/></>}

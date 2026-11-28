import { JsonLd } from "@/components/seo/JsonLd";
import { person, website, pageMetadata, description } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer/SiteFooter";
import { SiteHeader } from "@/components/site-header/SiteHeader";
import { getPublishedArticles, getPublishedCategories } from "@/lib/content";
import { getUncleTedColumns } from "@/lib/uncle-ted";
import { HomeWriting } from "@/components/home/HomeWriting";
import styles from "./personal.module.css";

export const metadata = {
  ...pageMetadata("/", "Ted Malanda – Writer, Humorist & Conservation Educationist", description),
  title: { absolute: "Ted Malanda – Writer, Humorist & Conservation Educationist" },
};

export default async function Home() {
  const [articles, columns, categories] = await Promise.all([
    getPublishedArticles().catch(() => []),
    getUncleTedColumns().catch(() => []),
    getPublishedCategories().catch(() => []),
  ]);

  return (
    <>
      <JsonLd data={[person, website]} />
      <SiteHeader />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>Welcome to my corner of the internet</p>
            <h1>I’m Ted Malanda.</h1>
            <p><strong>Writer. Humorist. Editor. Conservation educationist.</strong></p>
            <p>Stories about people, politics, wildlife and the wonderful absurdities of everyday Kenyan life.</p>
            <div className={styles.buttons}>
              <Link className={styles.button} href="/articles">Explore my writing →</Link>
              <Link className={styles.secondary} href="/about">More about me</Link>
            </div>
          </div>
          <Image src="/images/ted-cartoon.webp" alt="Ted Malanda’s cartoon portrait" width={958} height={960} priority />
        </section>

        <div className={styles.strip}>
          <span>Journalism</span>
          <span>Humour &amp; satire</span>
          <span>Conservation</span>
          <span>Kenyan life</span>
        </div>

        <HomeWriting articles={articles} section="latest" />

        <section className={styles.feature}>
          <Image src="/images/ted-portrait.webp" alt="Ted Malanda seated in a checked shirt" width={1200} height={1200} />
          <div>
            <p className={styles.kicker}>The man behind the words</p>
            <h2>There is more to me than the column.</h2>
            <p>My interests span journalism, storytelling and the natural world. From the newsroom to conservation communication, there is always another story worth telling.</p>
            <Link className={styles.link} href="/about">More about my journey →</Link>
          </div>
        </section>

        {!!categories.length && (
          <section className={styles.section}>
            <div className={styles.heading}>
              <h2>Explore by subject</h2>
            </div>
            <nav className={styles.topics} aria-label="Writing categories">
              {categories.map((c) => (
                <Link key={c.slug} href={`/articles?category=${encodeURIComponent(c.name)}#all-writing`}>
                  {c.name} →
                </Link>
              ))}
            </nav>
          </section>
        )}

        <section className={styles.talk}>
          <p className={styles.kicker}>With Uncle Ted</p>
          <h2>Ted Talk.</h2>
          <p>Life’s dilemmas. Uncle Ted’s answers.</p>
          <div className={styles.grid}>
            {columns.slice(0, 3).map((c) => (
              <article className={styles.card} key={c.id}>
                <h3><Link href={`/ted-talk/${c.slug}`}>{c.title}</Link></h3>
                <p>{c.teaser}</p>
              </article>
            ))}
          </div>
          <Link className={styles.link} href="/ted-talk">Explore Ted Talk →</Link>
        </section>

        <section className={styles.section}>
          <p className={styles.kicker}>Conservation &amp; environment</p>
          <h2>Beyond the newsroom.</h2>
          <p>Wildlife, the environment and the communities that live alongside nature are an important part of Ted’s professional interests.</p>
          <Link className={styles.link} href="/conservation">Explore conservation →</Link>
        </section>

        <HomeWriting articles={articles} section="archive" />

        <section className={styles.connect}>
          <h2>Let’s keep in touch.</h2>
          <p>The conversation continues on Facebook.</p>
          <a className={styles.button} href="https://www.facebook.com/ted.malanda/" target="_blank" rel="noreferrer">Follow Ted on Facebook →</a>
        </section>

        <section className={styles.closingFeature}>
          <div className={styles.closingVisual}>
            <Image
              src="/images/ted-home-bottom.png"
              alt="Ted Malanda featured in a roadside and portrait collage"
              width={1120}
              height={603}
            />
          </div>
          <div>
            <p className={styles.kicker}>More from the man behind the stories</p>
            <h2>Everyday life still has a thousand stories to tell.</h2>
            <p>
              Sharp observation, humour and the drama of ordinary Kenyan life all meet here. Settle in and discover another piece from the archive.
            </p>
            <Link className={styles.button} href="/archive">Find your next read →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

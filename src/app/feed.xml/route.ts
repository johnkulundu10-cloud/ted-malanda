import { absoluteUrl } from "@/lib/site-url";
import { getPublishedArticles } from "@/lib/content";
import { getUncleTedColumns } from "@/lib/uncle-ted";
import sanitizeHtml from "sanitize-html";
export const dynamic = "force-dynamic";
const xml = (s: string) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
const plain = (s:string) => sanitizeHtml(s,{allowedTags:[],allowedAttributes:{}});
export async function GET() {
 const [articles,columns] = await Promise.all([getPublishedArticles(),getUncleTedColumns()]);
 const entries = [...articles.filter(a=>a.content?.trim()).map(a=>({title:a.title, url:absoluteUrl(`/articles/${a.slug}`), summary:a.excerpt, date:a.publishedAt})), ...columns.map(c=>({title:c.title,url:absoluteUrl(`/ted-talk/${c.slug}`),summary:c.teaser,date:c.publishedAt}))].sort((a,b)=>(b.date??"").localeCompare(a.date??"")).slice(0,50);
 const items = entries.map(e=>`<item><title>${xml(e.title)}</title><link>${xml(e.url)}</link><guid isPermaLink="true">${xml(e.url)}</guid><description>${xml(plain(e.summary))}</description>${e.date?`<pubDate>${new Date(e.date).toUTCString()}</pubDate>`:""}</item>`).join("");
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Ted Malanda</title><link>${absoluteUrl("/")}</link><description>Writing, humour and commentary by Ted Malanda.</description><language>en</language><atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`, {headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, max-age=300"}});
}

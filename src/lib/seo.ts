import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
export const description = "Ted Malanda’s personal website: Kenyan humour, stories, commentary, Ted Talk and conservation writing.";
export const personId = `${siteUrl}/#ted-malanda`;
export const websiteId = `${siteUrl}/#website`;
export const person = { "@type": "Person", "@id": personId, name: "Ted Malanda", url: absoluteUrl("/about"), image: absoluteUrl("/images/ted-portrait.webp"), jobTitle: "Writer, humorist, editor and conservation educationist" };
export const website = { "@type": "WebSite", "@id": websiteId, name: "Ted Malanda", url: siteUrl + "/", description, publisher: { "@id": personId }, inLanguage: "en" };
export function pageMetadata(path: string, title: string, summary: string, image = "/images/social/homepage-preview.png"): Metadata {
 const url = absoluteUrl(path);
 return { title, description: summary, alternates: { canonical: url, types: { "application/rss+xml": "/feed.xml" } }, openGraph: { title, description: summary, url, siteName: "Ted Malanda", type: "website", locale: "en_KE", images: [{ url: absoluteUrl(image), width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", title, description: summary, images: [absoluteUrl(image)] } };
}
export function breadcrumbs(items: {name: string; path: string}[]) { return { "@type": "BreadcrumbList", itemListElement: [{name: "Home", path: "/"}, ...items].map((item, i) => ({ "@type": "ListItem", position: i+1, name: item.name, item: absoluteUrl(item.path) })) }; }
export function articleSchema({path,title,summary,date,image,category,author = "Ted Malanda"}: {path:string;title:string;summary:string;date?:string;image?:string;category?:string;author?:string}) {
 const url = absoluteUrl(path);
 return { "@type": "BlogPosting", "@id": `${url}#article`, headline:title, description:summary, url, mainEntityOfPage:url, isPartOf:{"@id":websiteId}, author:author === "Ted Malanda" ? {"@type":"Person",name:author,url:absoluteUrl("/about"),"@id":personId} : {"@type":"Person",name:author}, publisher:{"@type":"Person",name:"Ted Malanda","@id":personId}, ...(date?{datePublished:date}:{}), ...(image?{image:[absoluteUrl(image)]}:{}), ...(category?{articleSection:category}:{}), inLanguage:"en" };
}

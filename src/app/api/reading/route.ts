import { NextRequest, NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/content";
import { readingFeed, PAGE_SIZE } from "@/lib/reading-feed";
export async function GET(request:NextRequest){const p=request.nextUrl.searchParams;const offset=Number(p.get("offset")??0);if(!Number.isSafeInteger(offset)||offset<0)return NextResponse.json({error:"Invalid offset"},{status:400});const all=readingFeed(await getPublishedArticles(),p.get("slug")??"",p.get("category")??"");return NextResponse.json({items:all.slice(offset,offset+PAGE_SIZE),nextOffset:offset+PAGE_SIZE<all.length?offset+PAGE_SIZE:null},{headers:{"Cache-Control":"no-store"}});}

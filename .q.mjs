import { createClient } from "@sanity/client";
// Run with: node --env-file=.env.local .q.mjs
const token = process.env.SANITY_API_READ_TOKEN || process.env.SANITY_API_WRITE_TOKEN;
const c = createClient({projectId:"15ibs2d7",dataset:"production",apiVersion:"2024-01-01",useCdn:false,token,perspective:"raw"});
const r = await c.fetch(`*[_type=="blogPost"]|order(_updatedAt desc){_id,title,"slug":slug.current,published,publishedAt,_createdAt,_updatedAt,"cover":defined(coverImage.asset),category,coverColor,readTime,"bodyLen":length(pt::text(body))}`);
console.log(JSON.stringify(r,null,1));

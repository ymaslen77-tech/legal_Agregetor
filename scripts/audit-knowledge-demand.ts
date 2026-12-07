import {Prisma} from "@prisma/client";
import {prisma} from "../src/lib/prisma";
import {QNA_LEGAL_AREAS} from "../src/data/legal-qna-taxonomy";
import {KNOWLEDGE_DEMAND_SIGNALS} from "../src/data/knowledge-demand";
async function main(){
  if(!process.env.DATABASE_URL)throw Error("Read-only database URL is required");
  const values=KNOWLEDGE_DEMAND_SIGNALS.map(signal=>{
    const area=QNA_LEGAL_AREAS.find(a=>a.id===signal.area);
    if(!area)throw Error("Unknown area");
    return Prisma.sql`(${signal.area},${signal.id},ARRAY[${Prisma.join(area.sourceServiceSlugs)}]::text[],${signal.pattern})`;
  });
  const result=await prisma.$queryRaw<{area:string;id:string;area_questions:bigint;title_matches:bigint}[]>(Prisma.sql`
    WITH clusters(area,id,slugs,pattern) AS (VALUES ${Prisma.join(values)})
    SELECT c.area,c.id,count(q.id) AS area_questions,count(q.id) FILTER (WHERE q.title ~* c.pattern) AS title_matches
    FROM clusters c LEFT JOIN "Service" s ON s.slug=ANY(c.slugs)
    LEFT JOIN "Question" q ON q."serviceId"=s.id GROUP BY c.area,c.id ORDER BY c.area,c.id
  `);
  console.log(JSON.stringify({date:new Date().toISOString(),method:"overlapping title signals; no individual text",rows:result.map(r=>({...r,area_questions:Number(r.area_questions),title_matches:Number(r.title_matches)}))},null,2));
}
main().catch(()=>{console.error("Read-only demand audit failed");process.exitCode=1;}).finally(()=>prisma.$disconnect());

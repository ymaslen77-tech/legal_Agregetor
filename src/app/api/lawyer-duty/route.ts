import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {dutyPublicWhere} from "@/lib/lawyer-duty-presence";
import {checkRateLimit,clientKey} from "@/lib/request-security";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:Request){
  const limited=checkRateLimit({key:"public-duty:"+clientKey(request),limit:60,windowMs:600_000});if(limited)return limited;
  const headers={"Cache-Control":"no-store"};
  try{
    const now=new Date();
    const count=await prisma.lawyer.count({where:dutyPublicWhere(now)});
    return NextResponse.json({count,checkedAt:now.toISOString()},{headers});
  }catch{return NextResponse.json({count:null},{status:503,headers});}
}

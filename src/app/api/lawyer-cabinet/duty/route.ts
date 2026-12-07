import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {getCurrentLawyerUser} from "@/lib/server-auth";
import {checkRateLimit,clientKey,readJsonWithLimit,rejectCrossOrigin} from "@/lib/request-security";
import {dutyEligibilityWhere,dutyExpiry} from "@/lib/lawyer-duty-presence";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(request:Request){
  const crossOrigin=rejectCrossOrigin(request);if(crossOrigin)return crossOrigin;
  const user=await getCurrentLawyerUser();if(!user)return NextResponse.json({ok:false},{status:401});
  const limited=checkRateLimit({key:"lawyer-duty:"+clientKey(request,user.id),limit:40,windowMs:600_000});if(limited)return limited;
  let input:unknown;try{input=await readJsonWithLimit(request,512);}catch{return NextResponse.json({ok:false},{status:400});}
  if(!input||typeof input!=="object"||!("enabled" in input)||typeof input.enabled!=="boolean")return NextResponse.json({ok:false},{status:400});
  const expiresAt=dutyExpiry(input.enabled,new Date());
  try{
    const result=await prisma.lawyer.updateMany({where:input.enabled?{...dutyEligibilityWhere,userId:user.id}:{userId:user.id},data:{dutyAvailableUntil:expiresAt}});
    if(!result.count)return NextResponse.json({ok:false,message:"Дежурство доступно проверенным специалистам с одобренным профилем."},{status:403});
    return NextResponse.json({ok:true,expiresAt},{headers:{"Cache-Control":"no-store"}});
  }catch{return NextResponse.json({ok:false,message:"Не удалось обновить доступность."},{status:503});}
}

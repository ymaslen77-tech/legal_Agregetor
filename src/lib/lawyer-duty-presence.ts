import type { Prisma } from "@prisma/client";
import { NON_INDEXABLE_LAWYER_SLUG_PREFIXES, NON_INDEXABLE_LAWYER_USER_ID_PREFIXES } from "@/lib/seo";
export const DUTY_LEASE_MS=90_000;
export const DUTY_HEARTBEAT_MS=30_000;
export const dutyEligibilityWhere:Prisma.LawyerWhereInput={
  active:true,blocked:false,isVerified:true,profileStatus:"APPROVED",
  user:{role:"LAWYER"},
  NOT:[
    ...NON_INDEXABLE_LAWYER_SLUG_PREFIXES.map(prefix=>({slug:{startsWith:prefix}})),
    ...NON_INDEXABLE_LAWYER_USER_ID_PREFIXES.map(prefix=>({userId:{startsWith:prefix}}))
  ]
};
export function dutyExpiry(enabled:boolean,now:Date):Date|null{
  return enabled?new Date(now.getTime()+DUTY_LEASE_MS):null;
}
export function isDutyLeaseCurrent(expiry:Date|null,now:Date):boolean{
  return !!expiry&&expiry.getTime()>now.getTime()&&expiry.getTime()<=now.getTime()+DUTY_LEASE_MS;
}
export function dutyPublicWhere(now:Date):Prisma.LawyerWhereInput{
  return {...dutyEligibilityWhere,dutyAvailableUntil:{gt:now,lte:new Date(now.getTime()+DUTY_LEASE_MS)}};
}

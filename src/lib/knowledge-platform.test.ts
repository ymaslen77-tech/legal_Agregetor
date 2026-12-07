import assert from "node:assert/strict";
import {ownedQuestionWhere,questionProgress} from "@/lib/knowledge-question-account";
import {currentClaims,affectedKnowledgeRoutes,KNOWLEDGE_CLAIMS} from "@/data/knowledge-claims";
import {KNOWLEDGE_DEMAND_SNAPSHOT} from "@/data/knowledge-demand";
import {dutyExpiry,isDutyLeaseCurrent,dutyPublicWhere,DUTY_LEASE_MS} from "@/lib/lawyer-duty-presence";
const route="/problems/trudovoe-pravo/zarabotnaya-plata/";
assert.equal(currentClaims(route,"2026-12-08").length,1);
assert.deepEqual(currentClaims(route,"2027-01-09"),[]);
assert.deepEqual(currentClaims(route,"2026-12-07"),[]);
assert.deepEqual(currentClaims(route,"2026-12-08",[KNOWLEDGE_CLAIMS[0].id]),[]);
assert.deepEqual(affectedKnowledgeRoutes([KNOWLEDGE_CLAIMS[0].id]),[route]);
assert.deepEqual(currentClaims("/unrelated/","2026-12-08"),[]);
assert.equal(KNOWLEDGE_DEMAND_SNAPSHOT.areas.length,19);
assert.equal(KNOWLEDGE_DEMAND_SNAPSHOT.areas.reduce((s,a)=>s+a.questions,0),171643);
const now=new Date("2026-12-08T10:00:00Z");
assert.equal(dutyExpiry(false,now),null);
assert.equal(dutyExpiry(true,now)?.getTime(),now.getTime()+DUTY_LEASE_MS);
assert.equal(isDutyLeaseCurrent(null,now),false);
assert.equal(isDutyLeaseCurrent(now,now),false);
assert.equal(isDutyLeaseCurrent(dutyExpiry(true,now),now),true);
assert.equal(isDutyLeaseCurrent(dutyExpiry(true,now),new Date(now.getTime()+DUTY_LEASE_MS)),false);
assert.equal(dutyPublicWhere(now).isVerified,true);
assert.equal(dutyPublicWhere(now).blocked,false);
console.log("Claim freshness, affected routes, demand totals and duty expiry passed");

assert.deepEqual(ownedQuestionWhere("u1"),{ownerId:"u1"});
assert.throws(()=>ownedQuestionWhere(" "));
assert.equal(questionProgress("MODERATION","PENDING",1),"На модерации");
assert.equal(questionProgress("PUBLISHED","APPROVED",1),"Получен ответ");
assert.equal(questionProgress("PUBLISHED","APPROVED",0),"Ожидает ответа");

assert.equal(KNOWLEDGE_DEMAND_SNAPSHOT.signals.length,43);
assert.equal(new Set(KNOWLEDGE_DEMAND_SNAPSHOT.signals.map(s=>s.area)).size,19);
assert.equal(new Set(KNOWLEDGE_DEMAND_SNAPSHOT.signals.map(s=>s.id)).size,43);
for(const signal of KNOWLEDGE_DEMAND_SNAPSHOT.signals){assert.ok(signal.matches>=0);assert.ok(signal.matches<=(KNOWLEDGE_DEMAND_SNAPSHOT.areas.find(a=>a.id===signal.area)?.questions??-1));}

assert.equal(KNOWLEDGE_CLAIMS.length,3);
for(const claim of KNOWLEDGE_CLAIMS){
  for(const path of claim.routes){assert.ok(currentClaims(path,"2026-12-08").some(item=>item.id===claim.id));assert.ok(!currentClaims(path,"2026-12-08",[claim.id]).some(item=>item.id===claim.id));}
  assert.ok(claim.title.length>0&&claim.practicalSteps.length>0&&claim.questionQuery.length>0);
  assert.ok(new Set(claim.sources.filter(s=>s.access==="TEXT_READ").map(s=>s.publisher)).size>=3);
}
assert.equal(new Set(KNOWLEDGE_CLAIMS.map(c=>c.id)).size,3);

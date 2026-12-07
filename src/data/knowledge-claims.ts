/** Versioned claim registry. Only exact, inspected sources can support acceptance.
 * A claim is not a filing-ready document or a conclusion about individual facts. */
export type KnowledgeClaim=Readonly<{
  id:string;version:number;act:string;article:string;edition:string;
  checkedAt:string;reviewBy:string;proposition:string;limits:readonly string[];
  routes:readonly string[];sources:readonly {publisher:string;url:string;kind:"LAW_TEXT"|"OFFICIAL_GUIDANCE";access:"TEXT_READ"|"SNIPPET_ONLY"}[];
  status:"VERIFIED"|"REVIEW_REQUIRED"; 
}>;
export const KNOWLEDGE_CLAIMS:readonly KnowledgeClaim[]=[{
  id:"tk-136-payment-schedule",version:1,act:"ТК РФ",article:"136, ч. 6–8",edition:"25.05.2026",checkedAt:"2026-12-08",reviewBy:"2027-01-08",status:"VERIFIED",
  proposition:"По общему правилу работодатель перечисляет зарплату не реже одного раза за каждую половину месяца. День выплаты закрепляют в трудовом или коллективном договоре либо правилах внутреннего распорядка; от окончания расчётного периода до выплаты может пройти не больше 15 календарных дней.",
  limits:["Федеральный закон может устанавливать другие сроки для отдельных категорий работников.","Если установленный день выплаты приходится на выходной либо нерабочий праздник, деньги должны выдать до него.","Применимость зависит от наличия трудовых отношений и вида выплаты; этот тезис не определяет автоматически размер задолженности, компенсацию или срок обращения в суд."],
  routes:["/problems/trudovoe-pravo/zarabotnaya-plata/"],
  sources:[
    {publisher:"КонсультантПлюс",url:"https://www.consultant.ru/document/cons_doc_LAW_34683/a0a891ee650687026ef53d5d1194983419be6793/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"СудАкт",url:"https://sudact.ru/law/tk-rf/chast-iii/razdel-vi/glava-21/statia-136/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"Роструд",url:"https://rostrud.gov.ru/upload/iblock/0fc/prilozhenie.pdf#page=1",kind:"OFFICIAL_GUIDANCE",access:"TEXT_READ"},
    {publisher:"ГАРАНТ",url:"https://base.garant.ru/12125268/de552bd24cd9f823eda760c692e579e4/",kind:"LAW_TEXT",access:"SNIPPET_ONLY"}
  ]
}];
export function currentClaims(route:string,day:string,changedIds:readonly string[]=[]){
  return KNOWLEDGE_CLAIMS.filter(claim=>claim.status==="VERIFIED"&&claim.routes.includes(route)&&claim.checkedAt<=day&&day<=claim.reviewBy&&!changedIds.includes(claim.id)&&new Set(claim.sources.filter(s=>s.access==="TEXT_READ").map(s=>s.publisher)).size>=3);
}
export function affectedKnowledgeRoutes(claimIds:readonly string[]){
  return [...new Set(KNOWLEDGE_CLAIMS.filter(c=>claimIds.includes(c.id)).flatMap(c=>c.routes))];
}

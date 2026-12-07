import { buildQuestionSearchResults, groupSearchResults, searchSite, type SiteSearchResult } from "@/lib/site-search";
import type { Question } from "@/lib/types";
export const KNOWLEDGE_SEARCH_MAX_LENGTH=250;
export function normalizeKnowledgeQuery(value:string|string[]|undefined):string{
  return (Array.isArray(value)?value[0]??"":value??"").trim().slice(0,KNOWLEDGE_SEARCH_MAX_LENGTH);
}
/** Only public sanitized questions with a visible answer participate.
 * Existing publication controls remain authoritative; this is retrieval, not
 * legal verification or an assertion that the answer fits the new case. */
export function knowledgeSearchGroups(query:string,questions:Question[],extra:SiteSearchResult[]=[]){
  if(query.trim().length<2)return [];
  const answered=questions.filter(q=>q.status==="PUBLISHED"&&q.qualityStatus==="APPROVED"&&q.answers.length>0);
  const candidates=searchSite(query,80,[...buildQuestionSearchResults(answered),...extra]);
  // One canonical destination per result: keep the higher-ranked group.
  const seen=new Set<string>();
  const groups=groupSearchResults(query,candidates,{limitPerGroup:12});
  return groups.flatMap(group=>{
    const results=group.results.filter(result=>{
      if(seen.has(result.href))return false;
      seen.add(result.href);return true;
    });
    return results.length?[{...group,results}]:[];
  });
}

import {QNA_LEGAL_AREAS} from "@/data/legal-qna-taxonomy";
/** Aggregate title-match snapshot only. Clusters overlap and are not legal classifications or search traffic. */
export const KNOWLEDGE_DEMAND_SNAPSHOT={date:"2026-12-08",database:"pravopoisk_import_20261014",questions:171643,areas:QNA_LEGAL_AREAS.map(area=>({id:area.id,questions:area.baselineQuestions})),signals:[
{id:"alimony",area:"family",matches:4246},{id:"consumer",area:"consumer",matches:2784},{id:"debt",area:"credit-bankruptcy",matches:4146},{id:"dismissal",area:"labor",matches:1308},{id:"enforcement",area:"enforcement",matches:2988},{id:"housing",area:"housing",matches:665},{id:"inheritance",area:"inheritance",matches:2995},{id:"military",area:"military",matches:2691},{id:"property",area:"real-estate",matches:325},{id:"salary",area:"labor",matches:695}
]} as const;

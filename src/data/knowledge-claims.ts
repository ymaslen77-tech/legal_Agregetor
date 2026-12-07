/** Versioned claim registry. Only exact, inspected sources can support acceptance.
 * A claim is not a filing-ready document or a conclusion about individual facts. */
export type KnowledgeClaim=Readonly<{
  id:string;version:number;act:string;article:string;edition:string;
  checkedAt:string;reviewBy:string;title:string;questionQuery:string;practicalSteps:string;proposition:string;limits:readonly string[];
  routes:readonly string[];sources:readonly {publisher:string;url:string;kind:"LAW_TEXT"|"OFFICIAL_GUIDANCE";access:"TEXT_READ"|"SNIPPET_ONLY"}[];
  status:"VERIFIED"|"REVIEW_REQUIRED"; 
}>;
export const KNOWLEDGE_CLAIMS:readonly KnowledgeClaim[]=[{
  id:"tk-136-payment-schedule",version:1,act:"ТК РФ",article:"136, ч. 6–8",edition:"25.05.2026",checkedAt:"2026-12-08",reviewBy:"2027-01-08",status:"VERIFIED",
  title:"Как определить, задержана ли зарплата",questionQuery:"задержка зарплаты",practicalSteps:"Найдите установленную дату в документах работодателя. Сравните её с датой поступления денег по выписке. Составьте перечень расчётных периодов и неполученных сумм, сохраните расчётные листки и переписку.",
  proposition:"По общему правилу работодатель перечисляет зарплату не реже одного раза за каждую половину месяца. День выплаты закрепляют в трудовом или коллективном договоре либо правилах внутреннего распорядка; от окончания расчётного периода до выплаты может пройти не больше 15 календарных дней.",
  limits:["Федеральный закон может устанавливать другие сроки для отдельных категорий работников.","Если установленный день выплаты приходится на выходной либо нерабочий праздник, деньги должны выдать до него.","Применимость зависит от наличия трудовых отношений и вида выплаты; этот тезис не определяет автоматически размер задолженности, компенсацию или срок обращения в суд."],
  routes:["/problems/trudovoe-pravo/zarabotnaya-plata/"],
  sources:[
    {publisher:"КонсультантПлюс",url:"https://www.consultant.ru/document/cons_doc_LAW_34683/a0a891ee650687026ef53d5d1194983419be6793/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"СудАкт",url:"https://sudact.ru/law/tk-rf/chast-iii/razdel-vi/glava-21/statia-136/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"Роструд",url:"https://rostrud.gov.ru/upload/iblock/0fc/prilozhenie.pdf#page=1",kind:"OFFICIAL_GUIDANCE",access:"TEXT_READ"},
    {publisher:"ГАРАНТ",url:"https://base.garant.ru/12125268/de552bd24cd9f823eda760c692e579e4/",kind:"LAW_TEXT",access:"SNIPPET_ONLY"}
  ]
},{
  id:"sk-80-child-maintenance",version:1,act:"СК РФ",article:"80, п. 1–2",edition:"текст статьи проверен 08.12.2026",checkedAt:"2026-12-08",reviewBy:"2027-01-08",status:"VERIFIED",
  title:"Если второй родитель не участвует в содержании ребёнка",questionQuery:"взыскание алиментов на ребенка",
  proposition:"Обязанность обеспечивать несовершеннолетнего ребёнка лежит на родителях. Они могут договориться о порядке содержания, в том числе оформить алиментное соглашение. Если содержание не предоставляется, предусмотрено судебное взыскание алиментов.",
  practicalSteps:"Подготовьте документы о родстве, сведения об имеющемся соглашении или судебном акте, подтверждения выплат и расходов на ребёнка. Сначала определите задачу: первоначальное взыскание, изменение размера или исполнение уже существующего документа.",
  limits:["Размер алиментов, выбор приказного или искового производства и расчёт долга требуют отдельной проверки.","Правила содержания совершеннолетних детей и супругов здесь не рассматриваются.","Наличие спора о родстве или международного элемента меняет порядок анализа."],
  routes:["/problems/semya-i-deti/alimenty-na-rebenka/"],
  sources:[
    {publisher:"КонсультантПлюс",url:"https://www.consultant.ru/document/cons_doc_LAW_8982/939297ca809b2aa9866a81dbe3759fe66c596075/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"Клерк.Система",url:"https://klerk.systems/docs/sk_rf/article/80/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"СудАкт",url:"https://sudact.ru/law/sk-rf/razdel-v/glava-13_1/statia-80/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"ГАРАНТ",url:"https://base.garant.ru/10105807/134df926347d321d8dc82c9551519f33/",kind:"LAW_TEXT",access:"SNIPPET_ONLY"}
  ]
},{
  id:"tk-122-annual-leave",version:1,act:"ТК РФ",article:"122",edition:"25.05.2026",checkedAt:"2026-12-08",reviewBy:"2027-01-08",status:"VERIFIED",
  title:"Когда появляется право на ежегодный отпуск",questionQuery:"работодатель не дает ежегодный отпуск",
  proposition:"Оплачиваемый отпуск предоставляется каждый год. В первый рабочий год общее правило — возможность использовать отпуск после шести месяцев непрерывной работы у работодателя; по соглашению это возможно раньше. В последующие годы учитывается установленная очередность отпусков.",
  practicalSteps:"Проверьте дату начала работы, рабочий год, утверждённый график и документы о ранее использованных днях. Зафиксируйте просьбу предоставить отпуск и ответ работодателя. Если есть льготное основание, приложите подтверждающий документ.",
  limits:["До истечения шести месяцев обязательное предоставление по заявлению предусмотрено для работников до 18 лет, женщин непосредственно до или после отпуска по беременности и родам, усыновителей ребёнка младше трёх месяцев и иных предусмотренных законом случаев.","Право на отпуск не означает право самовольно выбрать любую дату отсутствия.","Перенос, отзыв, отпускные и компенсация при увольнении требуют проверки других норм."],
  routes:["/problems/trudovoe-pravo/ezhegodnyy-otpusk/"],
  sources:[
    {publisher:"КонсультантПлюс",url:"https://www.consultant.ru/document/cons_doc_LAW_34683/56236a39da1eba84f52b37d378edbffd1710628e/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"Контур.Норматив",url:"https://normativ.kontur.ru/document?documentId=508043&moduleId=1&pieceId=a122",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"Клерк.Система",url:"https://klerk.systems/docs/tk_rf/article/122/date20261013/",kind:"LAW_TEXT",access:"TEXT_READ"},
    {publisher:"ГАРАНТ",url:"https://base.garant.ru/12125268/28874dd65418c9d77e91c6f6abf9c861/",kind:"LAW_TEXT",access:"SNIPPET_ONLY"}
  ]
}];
export function currentClaims(route:string,day:string,changedIds:readonly string[]=[]){
  return KNOWLEDGE_CLAIMS.filter(claim=>claim.status==="VERIFIED"&&claim.routes.includes(route)&&claim.checkedAt<=day&&day<=claim.reviewBy&&!changedIds.includes(claim.id)&&new Set(claim.sources.filter(s=>s.access==="TEXT_READ").map(s=>s.publisher)).size>=3);
}
export function affectedKnowledgeRoutes(claimIds:readonly string[]){
  return [...new Set(KNOWLEDGE_CLAIMS.filter(c=>claimIds.includes(c.id)).flatMap(c=>c.routes))];
}

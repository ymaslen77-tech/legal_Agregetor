import {QNA_LEGAL_AREAS} from "@/data/legal-qna-taxonomy";
/** 43 overlapping title signals, not individual legal classifications, search traffic or a publication decision. */
export const KNOWLEDGE_DEMAND_SIGNALS=[
  {
    "area": "auto-insurance",
    "id": "accident",
    "pattern": "дтп|авари",
    "matches": 618
  },
  {
    "area": "auto-insurance",
    "id": "insurance",
    "pattern": "осаго|каско|страхов",
    "matches": 566
  },
  {
    "area": "business",
    "id": "business-contract",
    "pattern": "договор|контракт",
    "matches": 744
  },
  {
    "area": "business",
    "id": "business-insolvency",
    "pattern": "банкрот|ликвидац",
    "matches": 38
  },
  {
    "area": "civil-court",
    "id": "civil-procedure",
    "pattern": "иск|судебн.{0,10}решен|апелляц",
    "matches": 777
  },
  {
    "area": "civil-court",
    "id": "damages",
    "pattern": "ущерб|убытк|компенсац",
    "matches": 411
  },
  {
    "area": "consumer",
    "id": "consumer-return",
    "pattern": "возврат|вернуть|некачествен",
    "matches": 2784
  },
  {
    "area": "consumer",
    "id": "service-defect",
    "pattern": "услуг|работ.{0,10}некачествен",
    "matches": 222
  },
  {
    "area": "credit-bankruptcy",
    "id": "bankruptcy",
    "pattern": "банкрот",
    "matches": 1275
  },
  {
    "area": "credit-bankruptcy",
    "id": "debt",
    "pattern": "банкрот|кредит|долг",
    "matches": 4146
  },
  {
    "area": "credit-bankruptcy",
    "id": "mortgage",
    "pattern": "ипотек",
    "matches": 841
  },
  {
    "area": "criminal",
    "id": "criminal-case",
    "pattern": "уголовн.{0,15}дел|уголовн.{0,15}ответствен|приговор",
    "matches": 702
  },
  {
    "area": "criminal",
    "id": "fraud",
    "pattern": "мошенничеств",
    "matches": 233
  },
  {
    "area": "enforcement",
    "id": "account-arrest",
    "pattern": "арест.{0,20}счет|арест.{0,20}карт|удержан",
    "matches": 359
  },
  {
    "area": "enforcement",
    "id": "enforcement",
    "pattern": "пристав|исполнительн",
    "matches": 2988
  },
  {
    "area": "family",
    "id": "alimony",
    "pattern": "алимент",
    "matches": 4246
  },
  {
    "area": "family",
    "id": "division",
    "pattern": "раздел.{0,20}имуществ|совместно.{0,15}нажит",
    "matches": 645
  },
  {
    "area": "family",
    "id": "divorce",
    "pattern": "развод|расторжен.{0,15}брак",
    "matches": 2922
  },
  {
    "area": "housing",
    "id": "eviction",
    "pattern": "выселен|вселен|пропис",
    "matches": 971
  },
  {
    "area": "housing",
    "id": "housing",
    "pattern": "жкх|коммунальн|управляющ",
    "matches": 665
  },
  {
    "area": "housing",
    "id": "social-rent",
    "pattern": "социальн.{0,15}найм|соцнайм|муниципальн.{0,12}жил",
    "matches": 132
  },
  {
    "area": "inheritance",
    "id": "inheritance",
    "pattern": "наследств|завещан",
    "matches": 2995
  },
  {
    "area": "inheritance",
    "id": "inheritance-deadline",
    "pattern": "пропущен.{0,20}срок|срок.{0,20}наследств",
    "matches": 58
  },
  {
    "area": "internet-intellectual",
    "id": "copyright",
    "pattern": "авторск|интеллектуальн|товарн.{0,12}знак",
    "matches": 146
  },
  {
    "area": "internet-intellectual",
    "id": "personal-data",
    "pattern": "персональн.{0,15}данн",
    "matches": 72
  },
  {
    "area": "labor",
    "id": "dismissal",
    "pattern": "увольнен|уволил",
    "matches": 1308
  },
  {
    "area": "labor",
    "id": "leave",
    "pattern": "отпуск",
    "matches": 1421
  },
  {
    "area": "labor",
    "id": "salary",
    "pattern": "зарплат|заработн.{0,12}плат",
    "matches": 695
  },
  {
    "area": "medical",
    "id": "medical-care",
    "pattern": "врач|лечен|медицинск",
    "matches": 339
  },
  {
    "area": "medical",
    "id": "medical-damage",
    "pattern": "вред|некачествен|ошибк",
    "matches": 34
  },
  {
    "area": "migration",
    "id": "citizenship",
    "pattern": "гражданств|паспорт",
    "matches": 1083
  },
  {
    "area": "migration",
    "id": "residence",
    "pattern": "вид на жительств|внж|рвп|регистрац",
    "matches": 927
  },
  {
    "area": "military",
    "id": "military",
    "pattern": "контракт|ввк|увольнен",
    "matches": 2691
  },
  {
    "area": "military",
    "id": "military-payment",
    "pattern": "выплат|денежн.{0,15}довольств",
    "matches": 1271
  },
  {
    "area": "other-public-law",
    "id": "authority",
    "pattern": "действи.{0,15}должностн|жалоб|бездейств",
    "matches": 28
  },
  {
    "area": "other-public-law",
    "id": "education",
    "pattern": "образован|школ|университет",
    "matches": 38
  },
  {
    "area": "real-estate",
    "id": "land-boundary",
    "pattern": "межеван|границ.{0,20}участк|кадастр",
    "matches": 345
  },
  {
    "area": "real-estate",
    "id": "property",
    "pattern": "регистрац|егрн|росреестр",
    "matches": 325
  },
  {
    "area": "real-estate",
    "id": "shared-property",
    "pattern": "дол.{0,12}собствен|сособствен",
    "matches": 88
  },
  {
    "area": "social",
    "id": "benefits",
    "pattern": "пособи|льгот|социальн.{0,15}выплат",
    "matches": 745
  },
  {
    "area": "social",
    "id": "pension",
    "pattern": "пенси",
    "matches": 1574
  },
  {
    "area": "tax-administrative",
    "id": "administrative",
    "pattern": "административн|штраф",
    "matches": 955
  },
  {
    "area": "tax-administrative",
    "id": "tax",
    "pattern": "налог|ндфл|вычет",
    "matches": 2281
  }
] as const;
export const KNOWLEDGE_DEMAND_SNAPSHOT={date:"2026-12-08",database:"pravopoisk_import_20261014",questions:171643,areas:QNA_LEGAL_AREAS.map(area=>({id:area.id,questions:area.baselineQuestions})),signals:KNOWLEDGE_DEMAND_SIGNALS} as const;

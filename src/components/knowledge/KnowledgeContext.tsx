import Link from "next/link";
import {currentClaims} from "@/data/knowledge-claims";
import {DutyLawyerWidget} from "@/components/qna/DutyLawyerWidget";
export function KnowledgeContext({route}:{route:string}){
  const claims=currentClaims(route,new Date().toISOString().slice(0,10));
  return <section className="mx-auto max-w-5xl px-4 pb-8" aria-label="Правовые источники и помощь">
    {claims.map(claim=><article key={claim.id} className="mb-5 rounded-lg border border-line bg-white p-5">
      <h2 className="text-xl font-semibold">Как определить, задержана ли зарплата</h2>
      <p className="mt-2 text-xs text-zinc-600">Сверка нормы: {claim.checkedAt}. {claim.act}, ст. {claim.article}.</p>
      <p className="mt-3 leading-7">{claim.proposition}</p>
      <p className="mt-3 leading-7">Найдите установленную дату в документах работодателя. Сравните её с датой поступления денег по выписке. Составьте перечень расчётных периодов и неполученных сумм, сохраните расчётные листки и переписку.</p>
      <h3 className="mt-4 font-semibold">Что может изменить ответ</h3><ul className="mt-2 list-disc space-y-1 pl-5">{claim.limits.map(limit=><li key={limit}>{limit}</li>)}</ul>
      <h3 className="mt-4 font-semibold">Источники</h3><ul className="mt-2 list-disc space-y-1 pl-5">{claim.sources.filter(s=>s.access==="TEXT_READ").map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-trust underline">{s.publisher}</a></li>)}</ul>
      <Link href="/questions/?q=задержка%20зарплаты" className="mt-4 inline-block text-trust underline">Посмотреть похожие вопросы и ответы</Link>
    </article>)}
    <DutyLawyerWidget source={route} compact/>
  </section>;
}

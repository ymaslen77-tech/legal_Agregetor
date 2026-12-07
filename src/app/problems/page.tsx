import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { legalCategories } from "@/data/legal-categories";
import { QuestionModal } from "@/components/QuestionModal";
import { searchPublicQuestions } from "@/lib/repositories";
import { knowledgeSearchGroups,normalizeKnowledgeQuery,KNOWLEDGE_SEARCH_MAX_LENGTH } from "@/lib/knowledge-search";

const baseMetadata = {
  title: "Юридические ситуации — правовой навигатор",
  description: "Правовой навигатор: семейные и трудовые споры, военное право, кредиты, долги, ипотека и банкротство. Анкеты, документы и правовые источники.",
  path: "/problems/",
  isIndexable: true
};
type PageProps={searchParams?:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:PageProps):Promise<Metadata>{
  const params=searchParams?await searchParams:{};
  return buildMetadata({...baseMetadata,searchParams:params,isIndexable:params.q===undefined});
}

export default async function ProblemsPage({searchParams}:PageProps) {
  const params=searchParams?await searchParams:{};
  const query=normalizeKnowledgeQuery(params.q);
  const questions=query.length>=2?await searchPublicQuestions(query,{take:48}).catch(()=>[]):[];
  const groups=knowledgeSearchGroups(query,questions);
  const breadcrumbs = [
    { name: "Главная", path: "/" },
    { name: "Юридические ситуации", path: "/problems/" }
  ];

  return (
    <>
      <JsonLd data={query?[breadcrumbJsonLd(breadcrumbs)]:[breadcrumbJsonLd(breadcrumbs), collectionJsonLd()]} />
      <Breadcrumbs items={breadcrumbs} />
      <main>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-trust">Правовой навигатор</p>
          <h1 className="mt-2 text-4xl font-semibold text-ink">Юридические ситуации</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-700">
            Выберите область и жизненную ситуацию. Навигатор поможет уточнить факты, собрать документы и определить безопасный следующий шаг.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8" aria-label="Поиск решения">
          <form action="/problems/" role="search" className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="knowledge-query" className="sr-only">Опишите юридическую проблему</label>
            <input id="knowledge-query" type="search" name="q" defaultValue={query} maxLength={KNOWLEDGE_SEARCH_MAX_LENGTH} placeholder="Например, не выплачивают зарплату" className="min-h-12 flex-1 rounded-md border border-line px-4" />
            <button type="submit" className="min-h-12 rounded-md bg-trust px-6 font-semibold text-white">Найти решение</button>
          </form>
          {query?<div className="mt-8" data-testid="knowledge-search-results">
            <h2 className="text-2xl font-semibold text-ink">Результаты поиска</h2>
            <p className="mt-2 break-words text-sm text-zinc-600">Запрос: {query}</p>
            {groups.length?groups.map(group=><section key={group.type} className="mt-6"><h3 className="text-lg font-semibold">{group.title}</h3><p className="mt-1 text-sm text-zinc-600">{group.description}</p><div className="mt-3 grid gap-3 sm:grid-cols-2">{group.results.map(result=><Link key={result.href} href={result.href} className="rounded-lg border border-line bg-white p-4 hover:border-trust"><h4 className="font-semibold text-ink">{result.title}</h4>{result.description?<p className="mt-2 line-clamp-3 text-sm text-zinc-600">{result.description}</p>:null}<span className="mt-2 block text-sm font-semibold text-trust">{result.actionLabel??"Открыть"}</span></Link>)}</div></section>):<p className="mt-4 text-zinc-700">{query.length<2?"Введите не менее двух символов.":"Не нашли подходящего результата. Уточните обстоятельства или задайте вопрос юристу."}</p>}
            <aside className="mt-8 rounded-lg border border-line bg-white p-5"><h3 className="text-lg font-semibold">Нужно решение именно вашей ситуации?</h3><p className="mt-2 text-sm text-zinc-600">Похожие материалы не заменяют индивидуальную оценку. Бесплатный вопрос поступит на модерацию; время ответа зависит от доступности юристов.</p><div className="mt-4"><QuestionModal sourcePage="/problems/" label="Задать вопрос юристу бесплатно"/></div></aside>
          </div>:null}
        </section>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-semibold text-ink">Правовые области</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {legalCategories.map((category) => (
                <Link key={category.slug} href={`/problems/${category.slug}/`} className="rounded-lg border border-line bg-white p-5 shadow-sm hover:border-trust">
                  <h3 className="text-lg font-semibold text-ink">{category.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">{category.description}</p>
                </Link>
              ))}
              <Link href="/kredity-dolgi/" className="rounded-lg border border-line bg-white p-5 shadow-sm hover:border-trust" data-testid="credit-debt-navigator-link">
                <h3 className="text-lg font-semibold text-ink">Кредиты, долги, ипотека и банкротство</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">10 направлений, 60 ситуаций: анкеты, предварительные документы и безопасные следующие шаги. Проекты требуют индивидуальной юридической проверки.</p>
              </Link>
              <Link href="/voennoe-pravo/" className="rounded-lg border border-line bg-white p-5 shadow-sm hover:border-trust">
                <h3 className="text-lg font-semibold text-ink">Военное право</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">Контракт, увольнение, выплаты, ВВК, командование, призыв и мобилизация. 18 тем; юридические генераторы пока на проверке.</p>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function collectionJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Юридические ситуации",
    url: absoluteUrl("/problems/"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: legalCategories.length + 2,
      itemListElement: [
        ...legalCategories.map((category, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: category.title,
          url: absoluteUrl(`/problems/${category.slug}/`)
        })),
        { "@type": "ListItem", position: legalCategories.length + 1,
          name: "Кредиты, долги, ипотека и банкротство", url: absoluteUrl("/kredity-dolgi/") },
        { "@type": "ListItem", position: legalCategories.length + 2,
          name: "Военное право", url: absoluteUrl("/voennoe-pravo/") }
      ]
    }
  };
}

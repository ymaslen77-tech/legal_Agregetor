import type {Metadata} from "next";
import {AccountPageHeader} from "@/components/account/AccountShell";
import {QuestionModal} from "@/components/QuestionModal";
import {requireUserSession} from "@/lib/server-auth";
import {prisma} from "@/lib/prisma";
import {ownedQuestionWhere,questionProgress} from "@/lib/knowledge-question-account";
import {getPublicAnswerWhere} from "@/lib/qna-publication-rules";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Вопросы юристам",robots:{index:false,follow:false}};
export default async function AccountQuestionsPage(){
  const user=await requireUserSession();
  const questions=await prisma.question.findMany({
    where:ownedQuestionWhere(user.id),
    orderBy:{createdAt:"desc"},take:100,
    select:{id:true,title:true,status:true,qualityStatus:true,createdAt:true,answers:{where:getPublicAnswerWhere(),select:{id:true,text:true,authorType:true,publishedAt:true,lawyer:{select:{firstName:true,lastName:true}}},orderBy:{publishedAt:"desc"}}}
  }).catch(()=>null);
  return <div className="mx-auto grid max-w-7xl gap-6">
    <AccountPageHeader title="Вопросы юристам" description="Ваши вопросы и опубликованные ответы. Обновите страницу для проверки статуса."/>
    <div><QuestionModal sourcePage="/account/questions/" label="Задать вопрос юристу бесплатно"/></div>
    {questions===null?<p role="alert">Не удалось загрузить вопросы. Попробуйте позже.</p>:questions.length===0?<p>Нет вопросов, отправленных из этой учётной записи. Старые вопросы не присваиваются автоматически по адресу почты.</p>:questions.map(question=><article key={question.id} className="rounded-lg border border-line bg-white p-5">
      <h2 className="text-xl font-semibold">{question.title}</h2><p className="mt-2 text-sm text-zinc-600">{new Intl.DateTimeFormat("ru-RU").format(question.createdAt)} · {questionProgress(question.status,question.qualityStatus,question.answers.length)}</p>
      {question.status==="PUBLISHED"&&question.qualityStatus==="APPROVED"?question.answers.map(answer=><div key={answer.id} className="mt-4 border-t border-line pt-4"><p className="text-sm font-semibold">{answer.authorType==="ADMIN_ASSISTED"?"Ответ подготовлен редакцией при участии юриста":`Юрист: ${answer.lawyer.firstName} ${answer.lawyer.lastName}`}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-7">{answer.text}</p></div>):null}
    </article>)}
  </div>;
}

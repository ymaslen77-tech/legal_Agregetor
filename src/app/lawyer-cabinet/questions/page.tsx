import { LawyerQuestionsMock } from "@/components/lawyer-cabinet/LawyerCabinetMocks";
import { LawyerPlaceholderPage } from "@/components/lawyer-cabinet/LawyerCabinetShell";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Вопросы для ответа | Кабинет юриста",
  robots: { index: false, follow: false }
};

export default async function LawyerQuestionsPage() {
  const questions = await prisma.question
    .findMany({
      where: { status: "PUBLISHED", qualityStatus: "APPROVED", publicationConsentAt:{not:null}, answers:{none:{status:{in:["PUBLISHED","MODERATION"]}}} },
      include: { city: true, service: true, answers: { select: { id: true } } },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 30
    })
    .catch(() => []);

  return (
    <LawyerPlaceholderPage
      title="Вопросы для ответа"
      description="Новые вопросы после модерации, на которые ещё не поступил ответ. Первичный ответ бесплатный."
    >
      <LawyerQuestionsMock
        questions={questions.map((question) => ({
          id: question.id,
          category: question.service?.name ?? "Юридический вопрос",
          city: question.city?.name ?? "Россия",
          title: question.title,
          text: question.text,
          answersCount: question.answers.length,
          date: new Intl.DateTimeFormat("ru-RU").format(question.publishedAt ?? question.createdAt)
        }))}
      />
    </LawyerPlaceholderPage>
  );
}

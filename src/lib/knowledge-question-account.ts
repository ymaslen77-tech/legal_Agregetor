import type {Prisma} from "@prisma/client";
/** Ownership is always the authenticated user ID, never a submitted email. */
export function ownedQuestionWhere(ownerId:string):Prisma.QuestionWhereInput{
  if(!ownerId.trim())throw Error("Authenticated owner required");
  return {ownerId};
}
export function questionProgress(status:string,quality:string,approvedAnswers:number):string{
  if(status==="REJECTED"||status==="SPAM"||status==="DUPLICATE")return "Не опубликован";
  if(status!=="PUBLISHED"||quality!=="APPROVED")return "На модерации";
  return approvedAnswers>0?"Получен ответ":"Ожидает ответа";
}

"use client";
import {useEffect,useState} from "react";
import {QuestionModal} from "@/components/QuestionModal";
type Props={source?:string;compact?:boolean};
export function DutyLawyerWidget({source="questions",compact=false}:Props){
  const [count,setCount]=useState<number|null>(null);
  useEffect(()=>{
    let stopped=false;let controller:AbortController|undefined;
    async function load(){
      controller?.abort();controller=new AbortController();
      try{
        const response=await fetch("/api/lawyer-duty/",{cache:"no-store",signal:controller.signal});
        const data=await response.json();
        if(!stopped)setCount(response.ok&&Number.isSafeInteger(data.count)&&data.count>=0?data.count:null);
      }catch{if(!stopped)setCount(null);}
    }
    void load();const timer=window.setInterval(load,30_000);
    return()=>{stopped=true;controller?.abort();window.clearInterval(timer);};
  },[]);
  const sourcePage=source.startsWith("/")?source:"/"+source+"/";
  return <aside className={compact?"rounded-lg border border-line bg-white p-4":"mx-auto my-6 max-w-5xl rounded-lg border border-line bg-white p-5"} aria-label="Бесплатная помощь юриста">
    <h2 className="text-lg font-semibold">Не нашли решение? Задайте вопрос юристу</h2>
    <p role="status" className="mt-2 text-sm text-zinc-600">{count===null?"Доступность дежурных специалистов не подтверждена.":count===0?"Сейчас подтверждённых дежурных нет.":`Подтверждено дежурных специалистов: ${count}.`} Вопрос принимается на модерацию; срок ответа не гарантируется.</p>
    <div className="mt-3"><QuestionModal sourcePage={sourcePage} label="Задать вопрос юристу бесплатно"/></div>
  </aside>;
}

"use client";
import {useEffect,useRef,useState} from "react";
const DUTY_HEARTBEAT_MS=30_000;
export function LawyerDutyControl(){
  const [enabled,setEnabled]=useState(false);
  const [confirmed,setConfirmed]=useState(false);
  const [error,setError]=useState("");
  const busy=useRef(false);
  useEffect(()=>{
    if(!enabled)return;
    let stopped=false;
    const controller=new AbortController();
    async function renew(){
      if(document.visibilityState!=="visible"||busy.current)return;
      busy.current=true;
      try{
        const response=await fetch("/api/lawyer-cabinet/duty/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:true}),signal:controller.signal});
        if(!response.ok)throw Error("Дежурство не подтверждено сервером.");
        if(!stopped){setConfirmed(true);setError("");}
      }catch{if(!stopped){setConfirmed(false);setError("Дежурство не подтверждено. Проверьте профиль и соединение.");setEnabled(false);}}
      finally{busy.current=false;}
    }
    void renew();
    const timer=window.setInterval(renew,DUTY_HEARTBEAT_MS);
    document.addEventListener("visibilitychange",renew);
    return()=>{stopped=true;controller.abort();window.clearInterval(timer);document.removeEventListener("visibilitychange",renew);};
  },[enabled]);
  async function toggle(){
    if(!enabled){setError("");setConfirmed(false);setEnabled(true);return;}
    setEnabled(false);setConfirmed(false);
    try{
      const response=await fetch("/api/lawyer-cabinet/duty/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:false})});
      if(!response.ok)throw Error("off");
      setError("");
    }catch{setError("Не удалось подтвердить остановку. Статус истечёт автоматически.");}
  }
  return <section className="mb-5 rounded-lg border border-line bg-white p-4" aria-label="Дежурство юриста">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-semibold">Бесплатные первичные ответы</h2><p className="text-sm text-zinc-600">Включайте дежурство, только когда готовы отвечать на вопросы. При закрытии вкладки статус автоматически истекает.</p></div><button type="button" aria-pressed={enabled} onClick={()=>void toggle()} className="rounded-md border border-line px-4 py-2 font-semibold">{enabled?"Завершить дежурство":"Начать дежурство"}</button></div>
    <p role="status" className="mt-2 text-sm">{error|| (confirmed?"Дежурство подтверждено":enabled?"Подтверждаем доступность":"Дежурство выключено")}</p>
  </section>;
}

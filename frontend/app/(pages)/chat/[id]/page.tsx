"use client"

import { useParams } from "next/navigation"
import Header from "../components/Header"
import { Users } from "@/app/data/Users"
import SendForm from "../components/SendForm"
import { CheckCheck } from "lucide-react"

export default function () {
  const { id } = useParams()
  return (
    <>
      <Header user={Users[Number(id) - 1]}  ></Header>
      <div className=" bg-zinc-100 flex flex-col items-start h-screen space-y-5 w-full py-32 px-6">
        <MessageBox content="bonjour" />
        <MessageBox reply content="oui bonjour ça va ?" />
        <MessageBox reply content="mais sinon tu crois que je suis fort ou bien invinsible ?" />
        <MessageBox content="non" />
        <MessageBox reply content="comment ça ?" />
      </div>
      <SendForm />
    </>
  )
}

function MessageBox({ reply = false, content }: { reply?: boolean, content: string }) {

  const userMessageStyle = " bg-white self-start"
  const othuerMessageStyle = "bg-green-300/60 self-end"

  return (
    <div className={" rounded-2xl p-3 " + (reply ? othuerMessageStyle : userMessageStyle)}>
      <div className=" flex items-end gap-3 text-lg font-semibold">
        {content}
        <div className=" float-end flex items-end text-xs gap-2 justify-end">
          <div>17:09</div>
          <CheckCheck size={15} className=" text-blue-500" />
        </div>
      </div>
    </div>
  )
}
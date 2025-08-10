"use client"

import { Messages } from "@/app/data/Messages"
import MessageCard from "../ui/MessageCard"
import { useEffect, useState } from "react"

export default function MessagesList({ categorie = "" }: { categorie?: string }) {

  const [Liste, setListe] = useState<Messages[]>(Messages)

  useEffect(() => {
    if (categorie != "tous") {
      setListe(Messages.filter(el => el.categorie == categorie))
    }
    else {
      setListe(Messages)
    }
  }, [categorie])


  return (
    <div className=" p-2 pt-3 flex flex-col gap-8">
      {
        Liste.map((el: Messages, index) => (
          <MessageCard el={el} key={index} />
        ))
      }
    </div>
  )
}

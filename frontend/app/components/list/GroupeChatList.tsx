"use client"

import { useState } from 'react'
import GroupeChatCard from '../ui/GroupeChatCard'
import { GroupeChat } from '@/app/data/GroupeChat'

export default function GroupeChatList({ set }: State<string>) {

    const [currIndex, setCurrIndex] = useState(1)

    const handleChangeCurrIndex = (id: number, value: string) => {
        setCurrIndex(id)
        set(value.toLowerCase())
    }

    return (
        <div className=' p-3 flex gap-3 no-scrollbar items-center overflow-x-scroll'>
            {
                GroupeChat.map((el, index) => (
                    <GroupeChatCard key={index} onTap={() => handleChangeCurrIndex(el.id, el.label)} isActive={el.id == currIndex ? true : false} id={el.id} label={el.label} />
                ))
            }
        </div>
    )
}

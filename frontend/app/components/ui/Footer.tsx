"use client"

import { MessageCircle, MessageSquareText, Phone, Users } from "lucide-react";
import FooterNavItem from "./FooterNavItem";
import { useState } from "react";

export default function Footer() {


    const [currIndex, setCurrIndex] = useState<number>(0)

    const FooterNavItems: FooterNavType[] = [
        {
            icon: <MessageSquareText />,
            label: "Discussions",
            nb: 12,
        },
        {
            icon: <MessageCircle />,
            label: "Actus",
        },
        {
            icon: <Users />,
            label: "Communaut..."
        },
        {
            icon: <Phone />,
            label: "Appels",
            nb:5
        }
    ]

    return (
        <div className=" fixed bottom-0 py-5 px-2 flex items-center justify-between w-full">
            {
                FooterNavItems.map((el, index) => (
                    <FooterNavItem nb={el.nb} key={index} icon={el.icon} label={el.label} etat={index == currIndex ? true : false} onTap={() => setCurrIndex(index)} />
                ))
            }
        </div>
    )
}

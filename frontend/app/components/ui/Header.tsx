"use client"

import { Camera, MoreVertical, Search } from "lucide-react";
import { useState } from "react";
import { Popup } from "./Popup";

export default function Header() {

    const options = ["Nouveau groupe", "Nouvelle diffusion", "Appareils connectés", "Importants", "Tous lire", "Parametre"]
    const [showMoreOptions, setShowMoreOptions] = useState(false)

    return (
        <div className=" fixed shadow shadow-zinc-50 top-0 w-full p-5">
            <div className=" flex justify-between items-center">
                <h1 className=" text-green-500 text-2xl font-bold">WhatsApp</h1>
                <div className=" flex items-center gap-5">
                    <button><Camera /></button>
                    <button><Search /></button>
                    <div className=" relative" onClick={() => setShowMoreOptions(!showMoreOptions)}>
                        <MoreVertical />
                        <Popup options={options} show={showMoreOptions} />
                    </div>
                </div>
            </div>
        </div>
    )
}

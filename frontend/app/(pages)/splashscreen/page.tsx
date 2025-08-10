"use client"

import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { FaMeta } from "react-icons/fa6";

export default function SplashScreen() {

    useEffect(() => {
        setTimeout(() => {
            redirect("/home")
        }, 1000)

    }, [])

    return (
        <div className=" flex pb-20  flex-col justify-end gap-80 items-center h-screen w-full">
            <Image src={"/images/brands/01_Glyph/01_Digital/03_PNG/Green/Digital_Glyph_Green.png"} alt="" width={500} height={500} className=" size-24 self-center"></Image>
            <div className="  flex flex-col self-end justify-center w-full">
                <p className=" text-center text-zinc-500">from</p>
                <h1 className="text-3xl flex justify-center gap-2 items-center text-center  text-green-500"><FaMeta />Meta</h1>
            </div>
        </div>
    )
}

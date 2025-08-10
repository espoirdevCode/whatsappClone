"use client"

import { GlobalTheme } from "@/app/Theme";
import { ArrowLeft, MoreVertical, Phone, Video } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

enum UserStatus {
    ONLINE,
    ECRIS,
    AUDIO,
    DISCONNECT
}


export default function Header({ user }: { user: User }) {

    const router = useRouter()
    const backPage = () => {
        router.back()
    }

    return (
        <div className={" fixed top-0 w-full p-1 py-3 shadow shadow-zinc-100 " + (GlobalTheme.backgroundColor)}>
            <div className=" flex justify-between items-center">
                <div className=" flex items-center gap-3 ">
                    <div className=" flex items-center gap-1">
                        <ArrowLeft onClick={backPage} />
                        <Image src={user.profile} alt={user.nom} width={500} height={500} className=" size-12 rounded-full"></Image>
                    </div>
                    <div>
                        <h1 className=" text-sm font-bold">{user.nom}</h1>
                        <p className=" text-xs">
                            {user.status == UserStatus.ECRIS && "ecrit..."}
                            {user.status == UserStatus.AUDIO && "enregistre un audio..."}
                            {user.status == UserStatus.ONLINE && "en ligne"}
                            {user.status == UserStatus.DISCONNECT && ""}
                        </p>
                    </div>
                </div>
                <div className=" flex gap-5">
                    <Video size={23} />
                    <Phone size={23} />
                    <MoreVertical size={23} />
                </div>
            </div>
        </div>
    )
}

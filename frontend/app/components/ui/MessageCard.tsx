import { BadgeInfo, Check, CheckCheck, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

enum AccuserDeReception {
    LUE,
    RECU,
    ENVOYER,
    PAS_ENVOYER
}

export default function MessageCard({ el }: { el: Messages }) {
    return (
        <Link href={`/chat/${el.id}`} className=" flex gap-3 items-center">
            <Image src={el.profile} alt="" width={500} height={500} className=" object-cover size-16 rounded-full"></Image>
            <section className=" w-full">
                <div className=" flex justify-between">
                    <h1 className=" text font-bold">{el.nom}</h1>
                    <p className=" text-sm">{el.dateToReceive ?? el.dateTosend}</p>
                </div>
                <div className=" flex gap-3 items-center justify-between">
                    <div className=" flex items-center gap-3">
                        {
                            el.accuser == AccuserDeReception.LUE && <CheckCheck size={20} className="text-blue-500" />
                        }
                        {
                            el.accuser == AccuserDeReception.RECU && <CheckCheck size={20} className="text-zinc-500" />
                        }
                        {
                            el.accuser == AccuserDeReception.ENVOYER && <Check size={20} className="text-zinc-500" />
                        }
                        {
                            el.accuser == AccuserDeReception.PAS_ENVOYER && <Info size={20} className="text-red-500" />
                        }

                        <p>
                            {
                                el.content
                            }
                        </p>
                    </div>
                    {el.nb && <div className=" text-white bg-green-500 rounded-full size-5 flex justify-center items-center text-xs">
                        {el.nb}
                    </div>}
                </div>
            </section>
        </Link>
    )
}

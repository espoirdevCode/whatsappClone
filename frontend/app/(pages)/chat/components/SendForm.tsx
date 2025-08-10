import { Camera, Mic, Paperclip, Smile } from "lucide-react";

export default function SendForm() {
    return (
        <div className=" fixed bottom-0  flex gap-3 items-center left-0 p-3 w-full">
            <section className=" flex rounded-full h-12 bg-white justify-between items-center w-[85%]">
                <div className=" flex items-center gap-3 w-full p-1 px-2">
                    <div className=" flex gap-1">
                        <Smile size={40} />
                        <input placeholder="Entrez votre message..." className=" flex items-center w-full" />
                    </div>
                    <div className="">
                        <Paperclip />
                    </div>
                    <div className="">
                        <Camera />
                    </div>
                </div>
            </section>
            <div className="w-[15%]">
                <div className=" rounded-full text-white bg-green-500 size-12 flex justify-center items-center">
                    <Mic />
                </div>
            </div>
        </div>
    )
}

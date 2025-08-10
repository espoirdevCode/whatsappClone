"use client"

import GroupeChatList from "@/app/components/list/GroupeChatList";
import MessagesList from "@/app/components/list/MessagesList";
import FloatingActionButton from "@/app/components/ui/FloatingActionButton";
import Footer from "@/app/components/ui/Footer";
import Header from "@/app/components/ui/Header";
import { useState } from "react";


export default function Home() {

    const [categorie, setCategorie] = useState<string>("tous")

    return (
        < >
            <Header />
            <main className=" mt-20">
                <GroupeChatList set={setCategorie} />
                <MessagesList categorie={categorie} />
            </main>
            <FloatingActionButton />
            <Footer />
        </ >
    )
}

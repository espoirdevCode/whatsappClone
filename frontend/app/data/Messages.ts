enum AccuserDeReception {
    LUE,
    RECU,
    ENVOYER,
    PAS_ENVOYER
}

export const Messages: Messages[] = [
    {
        id: 1,
        nom: "Massamba chadrack",
        profile: "/images/citation2.jpg",
        dateTosend: "Hier",
        dateToReceive: "Hier",
        content: "Bonjour je suis arrivé",
        accuser: AccuserDeReception.LUE,
        categorie: "importants",
        nb:1

    },
    {
        id: 2,
        nom: "John Doe",
        profile: "/images/citation4.jpg",
        dateTosend: "25/07/2025",
        dateToReceive: "25/07/2025",
        content: "salut on garss",
        accuser: AccuserDeReception.ENVOYER,
        categorie: "tous"
    },
    {
        id: 3,
        nom: "EspoirDev",
        profile: "/images/moi2.jpg",
        dateTosend: "25/07/2025",
        dateToReceive: "25/07/2025",
        content: "salut on garss",
        accuser: AccuserDeReception.RECU,
        categorie: "tous"
    },
    {
        id: 4,
        nom: "Massamba",
        profile: "/images/moi2 (2).jpg",
        dateTosend: "25/07/2025",
        dateToReceive: "25/07/2025",
        content: "salut on garss",
        accuser: AccuserDeReception.PAS_ENVOYER,
        categorie: "tous"
    },

]
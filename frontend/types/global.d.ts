declare global {

    enum AccuserDeReception {
        LUE,
        RECU,
        ENVOYER,
        PAS_ENVOYER
    }

    enum UserStatus {
        ONLINE,
        ECRIS,
        AUDIO,
        DISCONNECT
    }

    type GroupeChat = {
        id: number,
        label: string,
        nombreMessages?: number | string = 0,
        isActive?: boolean = false,
        onTap?: () => void
    }
    
    type Messages = {
        id: number,
        nom: string,
        profile: string,
        dateTosend: string,
        dateToReceive: string,
        content: string,
        accuser: number,
        categorie?: string,
        nb?:number

    }

    type FooterNavType = {
        etat?: boolean,
        label: string,
        icon: ReactNode,
        nb?:number
        onTap?: () => void
    }

    type User = {
        id: string | number
        profile: string,
        nom: string,
        status?: number = UserStatus.DISCONNECT
    }

    type State<T> = {
        value?: string,
        set: Dispatch<SetStateAction<T>>
    }



}

export { }
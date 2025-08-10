enum UserStatus {
    ONLINE,
    ECRIS,
    AUDIO,
    DISCONNECT
}


export const Users: User[] = [
    {
        id: 1,
        nom: "Massamba chadrack",
        profile: "/images/citation2.jpg",
        status: UserStatus.ECRIS
    },
    {
        id: 2,
        nom: "John Doe",
        profile: "/images/citation4.jpg",
        status: UserStatus.ONLINE
    },
]
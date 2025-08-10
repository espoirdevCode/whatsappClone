export default function FooterNavItem({ etat = false, label, icon, onTap, nb }: FooterNavType) {

    const currStyle = "bg-green-500/20"
    const defaultStyle = "bg-transparent"

    return (
        <div onClick={onTap} className="  flex flex-col justify-center items-center">
            <div className={" p-1 px-7 relative rounded-full " + (etat ? currStyle : defaultStyle)}>
                {nb && <div className=" absolute bg-green-500 flex items-center justify-center text-white size-5 rounded-full right-3 -top-1 text-xs">{nb}</div>}
                {icon}
            </div>
            <p className=" text-sm font-bold">
                {label}
            </p>
        </div>
    )
}

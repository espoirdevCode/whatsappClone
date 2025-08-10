"use client"

export default function GroupeChatCard({ label, isActive, onTap, nombreMessages }: GroupeChat) {

  const currStyle = "bg-green-500/30"
  const defaultStyle = "bg-transparent "

  return (
    <div onClick={onTap} className={" p-1 px-5 rounded-full border  border-zinc-400 " + (isActive ? currStyle : defaultStyle)}>{label} {nombreMessages}</div>
  )
}

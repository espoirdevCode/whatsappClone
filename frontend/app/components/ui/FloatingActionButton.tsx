import { Plus, PlusSquare } from "lucide-react"
import { BsPlusSquare } from "react-icons/bs"

export default function FloatingActionButton() {
  return (
    <div className=" fixed bottom-32 p-5 rounded-2xl right-3.5 bg-green-500">
        <BsPlusSquare className="bg-white text-green-500 size-7"  />
    </div>
  )
}

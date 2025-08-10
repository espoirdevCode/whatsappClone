


export function Popup({ options, show = false }: { options: string[], show?: boolean }) {

    return (
        <>
            {show && <div  className={"  absolute -right-4 top-10 border border-zinc-200 shadow bg-white p-5 w-52 rounded "}>
                <ul className=" space-y-3">
                    {
                        options.map((el, index) => (
                            <li className=" font-semibold" key={index}>{el}</li>
                        ))
                    }
                </ul>
            </div>}
        </>

    )
}
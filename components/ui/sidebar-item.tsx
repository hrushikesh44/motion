import { ReactNode } from "react"

interface SidebarItemProps{
    item: string,
    icon: ReactNode
}

export function SidebarItem({ item, icon }: SidebarItemProps){
    return(
        <div className="flex items-center gap-3 text-neutral-400 w-full h-fit px-2 py-1 text-lg hover:bg-neutral-800 rounded-md cursor-pointer">
           <span>{icon}</span>
           <p className="text-[18px]">{item}</p>
        </div>
    )
}
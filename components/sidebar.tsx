import { SidebarItem } from "./ui/sidebar-item";
import { SidebarHeader } from "./ui/sidebar-header";
import { Home, Inbox, Search } from "./ui/icons";

export function Sidebar(){
    return(
        <div className="w-60 border-r border-white/20 h-screen overflow-hidden">
            <div className="p-4">
                {/* Sidebar Header*/}
                <SidebarHeader />
            </div>
            <div className="p-4">
                {/*Sidebar Items */}
                <SidebarItem icon={<Home /> } item="Home"/>
                <SidebarItem icon={<Search />} item="Search"/>
                <SidebarItem icon={<Inbox />} item="Inbox"/>
            </div>
            <div>
                {/*Sidebar footer */}
            </div>
        </div>
    )
}

import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Files,
    Folder,
    Upload,
    Bot,
    Settings
} from "lucide-react";

function Sidebar() {

    const menuItems = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Documents", path: "/documents", icon: Files },
        { name: "Categories", path: "/categories", icon: Folder },
        { name: "Upload Document", path: "/upload", icon: Upload },
        { name: "AI Assistant", path: "/assistant", icon: Bot },
        { name: "Settings", path: "/settings", icon: Settings },
        { name: "Users", path: "/users", icon: Folder }
    ];

    return (
        <aside className="sidebar">

            <h2>Knowledge Base</h2>

            <nav>
                <ul>
                    {menuItems.map((item) => {

                        const Icon = item.icon;

                        return (
                            <li key={item.path}>
                                <NavLink to={item.path}>
                                    <Icon size={20} />
                                    <span>{item.name}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>

        </aside>
    );
}

export default Sidebar;

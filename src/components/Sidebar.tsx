import { ComponentType } from 'react';
import { LayoutDashboard, BookOpen, Calendar, Bookmark, Users, UserPlus, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';

interface MenuItem {
    icon: ComponentType<{ className?: string }>;
    label: string;
    active?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: BookOpen, label: 'My Projects' },
    { icon: Calendar, label: 'Schedule' },
    { icon: Bookmark, label: 'Bookmark Projects' },
    { icon: Users, label: 'Mentor Connect' },
    { icon: UserPlus, label: 'Peer Connect' },
    { icon: Settings, label: 'Settings' },
];

export const Sidebar = () => {
    return (
        <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-10">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                    V
                </div>
                <span className="text-xl font-bold text-slate-800">VolunteerCloud</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                {MENU_ITEMS.map((item) => (
                    <button
                        key={item.label}
                        className={clsx(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                            item.active
                                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                        )}
                    >
                        <item.icon className="w-5 h-5" />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 transition-colors">
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">Log Out</span>
                </button>
            </div>
        </aside>
    );
};

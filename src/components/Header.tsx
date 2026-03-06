import { Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { USERS } from '../data/mockData';

export const Header = () => {
    const { user, loginAs } = useAuth();

    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 fixed top-0 left-64 right-0 z-10">
            {/* Search */}
            <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full w-96">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                    type="text"
                    placeholder="Search projects..."
                    className="bg-transparent border-none outline-none text-sm text-slate-700 w-full"
                />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                {/* Persona Switcher (For Demo) */}
                <select
                    className="text-xs bg-slate-100 border-none rounded px-2 py-1 text-slate-600 cursor-pointer outline-none hover:bg-slate-200"
                    value={user.id.includes('1') ? 'aster' : user.id.includes('2') ? 'sarah' : 'paul'}
                    onChange={(e) => loginAs(e.target.value)}
                >
                    <option value="aster">Aster (Beginner)</option>
                    <option value="sarah">Sarah (Intermediate)</option>
                    <option value="paul">Paul (Expert)</option>
                </select>

                <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white translate-x-1/2 -translate-y-1/2"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                    <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                    <div className="hidden md:block">
                        <p className="text-sm font-semibold text-slate-800 leading-tight">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.rank} Volunteer</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

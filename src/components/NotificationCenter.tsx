import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { MOCK_NOTIFICATIONS } from '../data/mockData';
import { useEffect, useState } from 'react';
import { Bell, Trophy, Zap, Star } from 'lucide-react';
import { Notification } from '../types';

const Icons = {
    achievement: Trophy,
    urgent: Zap,
    opportunity: Star,
    info: Bell
};

export const NotificationCenter = () => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        // Load notifications for current user
        const userNotifs = MOCK_NOTIFICATIONS[user.id.includes('1') ? 'aster' : user.id.includes('2') ? 'sarah' : 'paul'] || [];
        setNotifications(userNotifs);

        // Simulate new notification coming in after 5 seconds for Demo effect
        const timer = setTimeout(() => {
            if (user.role === 'Beginner') {
                const newNotif: Notification = { id: 'new1', type: 'achievement', title: 'Points Updated', message: '+5 Points for logging in!', timestamp: 'Now', read: false };
                setNotifications(prev => [newNotif, ...prev]);
            }
        }, 5000);

        return () => clearTimeout(timer);
    }, [user]);

    const removeNotif = (id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-80 pointer-events-none">
            <AnimatePresence>
                {notifications.map((notif) => {
                    const Icon = Icons[notif.type];
                    return (
                        <motion.div
                            key={notif.id}
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 100, opacity: 0 }}
                            className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 pointer-events-auto flex gap-3 items-start"
                            onClick={() => removeNotif(notif.id)}
                        >
                            <div className={`p-2 rounded-xl ${notif.type === 'urgent' ? 'bg-red-100 text-red-600' :
                                    notif.type === 'achievement' ? 'bg-yellow-100 text-yellow-600' :
                                        notif.type === 'opportunity' ? 'bg-indigo-100 text-indigo-600' :
                                            'bg-slate-100 text-slate-600'
                                }`}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">{notif.title}</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
                                <span className="text-[10px] text-slate-400 mt-1 block">{notif.timestamp}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
};

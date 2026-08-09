import { useState, useEffect } from 'react';
import { Trash2, Video, Calendar, Clock, LogOut, CheckCircle, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Booking {
    id: string;
    name: string;
    email: string;
    topic: string;
    date: string;
    time: string;
    link: string;
    status: 'Pending' | 'Completed';
    created_at: string;
}

const AdminDashboard = () => {
    const { language, isRTL } = useLanguage();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [searchTerm, setSearchTerm] = useState('');

    // Simple translation helper
    const translations: Record<string, Record<string, string>> = {
        en: {
            'admin.dashboardTitle': 'Booking Dashboard',
            'admin.logout': 'Logout',
            'admin.totalBookings': 'Total Bookings',
            'admin.upcoming': 'Upcoming',
            'admin.completed': 'Completed',
            'admin.recentBookings': 'Recent Bookings',
            'admin.searchPlaceholder': 'Search email or name...',
            'admin.client': 'Client',
            'admin.dateTime': 'Date & Time',
            'admin.topic': 'Topic',
            'admin.meetingLink': 'Meeting Link',
            'admin.actions': 'Actions',
            'admin.noBookings': 'No bookings found.',
            'admin.confirmDelete': 'Are you sure you want to delete this booking?',
            'admin.confirmLogout': 'Are you sure you want to logout?',
            'admin.join': 'Join',
            'admin.noTopic': 'No topic provided',
            'admin.deleteBooking': 'Delete Booking',
        },
        ar: {
            'admin.dashboardTitle': 'لوحة التحكم في الحجوزات',
            'admin.logout': 'تسجيل الخروج',
            'admin.totalBookings': 'إجمالي الحجوزات',
            'admin.upcoming': 'القادمة',
            'admin.completed': 'المكتملة',
            'admin.recentBookings': 'الحجوزات الأخيرة',
            'admin.searchPlaceholder': 'ابحث عن اسم أو بريد إلكتروني...',
            'admin.client': 'العميل',
            'admin.dateTime': 'التاريخ والوقت',
            'admin.topic': 'موضوع الجلسة',
            'admin.meetingLink': 'رابط الاجتماع',
            'admin.actions': 'الإجراءات',
            'admin.noBookings': 'لم يتم العثور على أي حجوزات.',
            'admin.confirmDelete': 'هل أنت متأكد من رغبتك في حذف هذا الحجز؟',
            'admin.confirmLogout': 'هل أنت متأكد من رغبتك في تسجيل الخروج؟',
            'admin.join': 'انضمام',
            'admin.noTopic': 'لم يتم تحديد موضوع',
            'admin.deleteBooking': 'حذف الحجز',
        },
    };

    const t = (key: string) => translations[language]?.[key] || translations['en'][key] || key;

    useEffect(() => {
        // Load bookings
        const savedBookings = JSON.parse(localStorage.getItem('admin_bookings') || '[]');
        setBookings(savedBookings);

        // Security check
        if (!sessionStorage.getItem('admin_auth')) {
            window.location.hash = '#admin';
        }
    }, []);

    const handleDelete = (id: string) => {
        if (confirm(t('admin.confirmDelete'))) {
            const updated = bookings.filter(b => b.id !== id);
            setBookings(updated);
            localStorage.setItem('admin_bookings', JSON.stringify(updated));
        }
    };

    const handleLogout = () => {
        if (confirm(t('admin.confirmLogout'))) {
            sessionStorage.removeItem('admin_auth');
            // Use location.href for clean navigation
            window.location.href = window.location.pathname;
        }
    };

    // Defensive fallbacks: use (|| '') to guard against null/undefined name or email
    const filteredBookings = bookings.filter(b =>
        (b.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (b.email || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 font-inter" dir={isRTL ? 'rtl' : 'ltr'}>
            {/* Navbar */}
            <nav className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="bg-primary-600 text-white px-3 py-1 rounded-lg font-bold text-sm">ADMIN</div>
                    <h1 className="text-xl font-bold dark:text-white">{t('admin.dashboardTitle')}</h1>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 px-4 py-2 rounded-lg transition-colors"
                >
                    <LogOut size={18} /> {t('admin.logout')}
                </button>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('admin.totalBookings')}</div>
                        <div className="text-3xl font-bold dark:text-white">{bookings.length}</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('admin.upcoming')}</div>
                        <div className="text-3xl font-bold text-primary-600">{bookings.filter(b => b.status === 'Pending').length}</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
                        <div className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-1">{t('admin.completed')}</div>
                        <div className="text-3xl font-bold text-green-500">0</div>
                    </div>
                </div>

                {/* Filter and Table */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 justify-between items-center">
                        <h2 className="text-lg font-bold dark:text-white">{t('admin.recentBookings')}</h2>
                        <div className="relative w-full md:w-64">
                            <Search
                                className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 text-gray-400`}
                                size={18}
                            />
                            <input
                                type="text"
                                placeholder={t('admin.searchPlaceholder')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className={`w-full ${isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 rounded-lg border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500`}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className={`w-full ${isRTL ? 'text-right' : 'text-left'}`}>
                            <thead className="bg-gray-50 dark:bg-slate-700/50 text-gray-500 dark:text-gray-400 text-sm uppercase">
                                <tr>
                                    <th className="px-6 py-4">{t('admin.client')}</th>
                                    <th className="px-6 py-4">{t('admin.dateTime')}</th>
                                    <th className="px-6 py-4">{t('admin.topic')}</th>
                                    <th className="px-6 py-4">{t('admin.meetingLink')}</th>
                                    <th className={`px-6 py-4 ${isRTL ? 'text-left' : 'text-right'}`}>{t('admin.actions')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                                {filteredBookings.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                                            {t('admin.noBookings')}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredBookings.map((booking) => (
                                        <tr key={booking.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-bold dark:text-white">{booking.name}</div>
                                                <div className="text-sm text-gray-500">{booking.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm dark:text-gray-300">
                                                    <Calendar size={14} className="text-primary-500" />
                                                    {booking.date}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                                    <Clock size={14} />
                                                    {booking.time}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300 max-w-xs truncate">
                                                {booking.topic || t('admin.noTopic')}
                                            </td>
                                            <td className="px-6 py-4">
                                                <a
                                                    href={booking.link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-900/40 transition-colors"
                                                >
                                                    <Video size={14} /> {t('admin.join')}
                                                </a>
                                            </td>
                                            <td className={`px-6 py-4 ${isRTL ? 'text-left' : 'text-right'}`}>
                                                <button
                                                    onClick={() => handleDelete(booking.id)}
                                                    className="text-red-400 hover:text-red-500 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                    title={t('admin.deleteBooking')}
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;

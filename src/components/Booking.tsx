import { useState, useMemo, FormEvent } from 'react';
import {
    Calendar as CalendarIcon,
    Clock,
    CheckCircle,
    ArrowRight,
    Video
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import emailjs from 'emailjs-com';
import logger from '../utils/logger';
import Toast from './Toast';

/* ===============================
   EmailJS Configuration (from .env)
================================ */
const EMAILJS_CONFIG = {
    SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
};

/* ===============================
   Component
================================ */
const Booking = () => {
    const { t, isRTL } = useLanguage();

    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        topic: ''
    });

    const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: 'success' | 'error' }>({
        isVisible: false,
        message: '',
        type: 'success'
    });

    const [currentMonth, setCurrentMonth] = useState(new Date());

    /* ===============================
       Calendar Helpers
    ================================ */
    const daysInMonth = (year: number, month: number) =>
        new Date(year, month + 1, 0).getDate();

    const firstDayOfMonth = (year: number, month: number) =>
        new Date(year, month, 1).getDay();

    const getYMD = (date: Date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };

    const generateCalendarDays = () => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const days = [];
        const totalDays = daysInMonth(year, month);
        const startDay = firstDayOfMonth(year, month);

        for (let i = 0; i < startDay; i++) days.push(null);
        for (let i = 1; i <= totalDays; i++) {
            days.push(new Date(year, month, i));
        }
        return days;
    };

    const changeMonth = (offset: number) => {
        const next = new Date(currentMonth);
        next.setMonth(currentMonth.getMonth() + offset);
        setCurrentMonth(next);
    };

    const isDateAvailable = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (date < today) return false;
        if ([5, 6].includes(date.getDay())) return false;

        const limit = new Date();
        limit.setDate(limit.getDate() + 60);
        if (date > limit) return false;

        return true;
    };

    /* ===============================
       Time Slots
    ================================ */
    const timeSlots = useMemo(() => {
        const slots = [];
        const now = new Date();
        const currentHour = now.getHours();

        // 🔍 Fetch existing bookings to filter
        const bookings = JSON.parse(localStorage.getItem('admin_bookings') || '[]');
        const bookedTimesForDate = bookings
            .filter((b: any) => b.rawDate === selectedDate)
            .map((b: any) => b.time);

        // Logic to match how dateStr is generated in calendar (Local midnight)
        const todayStr = getYMD(now);

        const isToday = selectedDate === todayStr;

        for (let hour = 9; hour <= 21; hour++) {
            // If it's today, skip past hours
            if (isToday && hour <= currentHour) continue;

            const h = hour > 12 ? hour - 12 : hour;
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const timeSlot = `${h}:00 ${ampm}`;

            // ⛔ Skip if already booked
            if (bookedTimesForDate.includes(timeSlot)) continue;

            slots.push(timeSlot);
        }
        return slots;
    }, [selectedDate]);

    const formatDate = (date: Date) =>
        date.toLocaleDateString(isRTL ? 'ar-EG' : 'en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });

    /* ===============================
       Send Booking Email
    ================================ */
    /* ===============================
       Send Booking Email
    ================================ */
    const handleBooking = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const safeDate = selectedDate;
        const safeTime = selectedTime?.replace(':', '').replace(' ', '');
        const meetingLink = `https://meet.jit.si/AlhassanGamalSession-${safeDate}-${safeTime}`;

        const templateParams = {
            from_name: formData.email.split('@')[0],
            from_email: formData.email,
            to_email: formData.email,
            attendee_email: formData.email,
            user_email: formData.email,        // ✅ Added as requested
            topic: formData.topic,
            booking_date: formatDate(new Date(selectedDate.replace(/-/g, '/'))), // 📅 Force Local Parsing
            booking_time: selectedTime,
            meeting_link: meetingLink,
            session_link: meetingLink,
            language: isRTL ? 'Arabic' : 'English'
        };

        // 💾 Save to LocalStorage for Admin Dashboard
        const newBooking = {
            id: Date.now().toString(),
            name: templateParams.from_name,
            email: formData.email,
            topic: formData.topic,
            date: templateParams.booking_date,
            rawDate: selectedDate, // 🔑 Added for easy filtering
            time: selectedTime,
            link: meetingLink,
            status: 'Pending',
            created_at: new Date().toISOString()
        };

        const existingBookings = JSON.parse(localStorage.getItem('admin_bookings') || '[]');
        localStorage.setItem('admin_bookings', JSON.stringify([newBooking, ...existingBookings]));

        try {
            await emailjs.send(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                templateParams,
                EMAILJS_CONFIG.PUBLIC_KEY
            );

            setStep(3);
            setTimeout(() => {
                const element = document.getElementById('booking');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } catch (error: unknown) {
            logger.error('EmailJS Error:', error);
            setToast({
                isVisible: true,
                message: isRTL
                    ? 'حدث خطأ أثناء الحجز. يرجى التحقق من الاتصال والمحاولة مرة أخرى.'
                    : 'Something went wrong with your booking. Please check your connection and try again.',
                type: 'error'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const weekDays = isRTL
        ? ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
        : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    /* ===============================
       Render
    ================================ */
    return (
        <section id="booking" className="py-20 relative">
            <Toast
                isVisible={toast.isVisible}
                message={toast.message}
                type={toast.type}
                onClose={() => setToast({ ...toast, isVisible: false })}
            />
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                {/* Visual Step Progress Indicator */}
                <div className="mb-20 max-w-3xl mx-auto">
                    <div className="relative flex justify-between items-center">
                        {/* Progress Background Line */}
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-secondary-200 dark:bg-white/5 -translate-y-1/2 -z-10" />
                        {/* Active Progress Line */}
                        <div
                            className="absolute top-1/2 left-0 h-0.5 bg-primary-600 transition-all duration-700 -translate-y-1/2 -z-10"
                            style={{ width: `${((step - 1) / 2) * 100}%` }}
                        />

                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex flex-col items-center gap-3">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-all duration-500 shadow-xl ${step >= s
                                    ? 'bg-primary-600 text-white scale-110'
                                    : 'bg-white dark:bg-secondary-900 text-secondary-400 ring-1 ring-secondary-200 dark:ring-white/10'
                                    }`}>
                                    {step > s ? <CheckCircle size={20} /> : s}
                                </div>
                                <span className={`text-[10px] uppercase tracking-[0.2em] font-black transition-colors duration-500 ${step >= s ? 'text-secondary-900 dark:text-white' : 'text-secondary-400'
                                    }`}>
                                    {s === 1 ? t('booking.step1') :
                                        s === 2 ? t('booking.step2') :
                                            t('booking.step3')}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* STEP 1 - Technical Calendar Overhaul */}
                {step === 1 && (
                    <div className="grid lg:grid-cols-12 gap-16 items-start animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <div className="lg:col-span-12 mb-8 text-center max-w-2xl mx-auto">
                            <h2 className="text-3xl font-black text-secondary-900 dark:text-white tracking-tighter uppercase mb-4">
                                {t('booking.title')}
                            </h2>
                            <p className="text-base text-secondary-500 dark:text-secondary-400 font-medium">
                                {t('booking.subtitle')}
                            </p>
                        </div>

                        <div className="lg:col-span-7 glass-card p-8 rounded-[2.5rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-2xl">
                            <div className="flex justify-between items-center mb-8 bg-secondary-50 dark:bg-white/5 p-4 rounded-2xl">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 text-primary-500">
                                    <CalendarIcon size={18} /> {t('booking.selectDay')}
                                </span>
                                <div className="flex items-center gap-6">
                                    <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-primary-100 dark:hover:bg-primary-500/20 rounded-lg transition-colors" aria-label="Previous Month">
                                        <ArrowRight className="rotate-180" size={20} />
                                    </button>
                                    <span className="text-sm font-black uppercase tracking-widest text-secondary-900 dark:text-white min-w-[120px] text-center">
                                        {currentMonth.toLocaleDateString(
                                            isRTL ? 'ar-EG' : 'en-US',
                                            { month: 'long', year: 'numeric' }
                                        )}
                                    </span>
                                    <button onClick={() => changeMonth(1)} className="p-2 hover:bg-primary-100 dark:hover:bg-primary-500/20 rounded-lg transition-colors" aria-label="Next Month">
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-3">
                                {weekDays.map(d => (
                                    <div key={d} className="text-center text-[10px] font-black uppercase tracking-widest text-secondary-400 pb-4">
                                        {d}
                                    </div>
                                ))}

                                {generateCalendarDays().map((date, i) => {
                                    if (!date) return <div key={i} />;

                                    const dateStr = getYMD(date);
                                    const isSelected = selectedDate === dateStr;
                                    const isToday = getYMD(new Date()) === dateStr;
                                    const available = isDateAvailable(date);

                                    return (
                                        <button
                                            key={i}
                                            disabled={!available}
                                            onClick={() => setSelectedDate(dateStr)}
                                            className={`h-14 lg:h-16 flex flex-col items-center justify-center rounded-2xl text-sm font-black transition-all relative overflow-hidden group ${isSelected
                                                ? 'bg-primary-600 text-white shadow-xl shadow-primary-500/20'
                                                : isToday
                                                    ? 'ring-2 ring-primary-500 text-primary-600 dark:text-primary-400'
                                                    : 'hover:bg-secondary-50 dark:hover:bg-white/10 text-secondary-900 dark:text-white'
                                                } ${!available ? 'opacity-20 cursor-not-allowed grayscale' : ''}`}
                                        >
                                            <span className="relative z-10">{date.getDate()}</span>
                                            {available && !isSelected && (
                                                <div className="absolute bottom-1 w-1 h-1 bg-primary-500 rounded-full scale-0 group-hover:scale-150 transition-transform" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-10">
                            <div className="glass-card p-10 rounded-[2.5rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-2xl">
                                <label className="text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 text-accent-cyan mb-8">
                                    <Clock size={18} /> {t('booking.selectTime')}
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    {timeSlots.map(time => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${selectedTime === time
                                                ? 'bg-accent-cyan text-white shadow-xl shadow-accent-cyan/20 scale-105'
                                                : 'bg-secondary-50 dark:bg-white/5 text-secondary-600 dark:text-secondary-400 hover:bg-secondary-100 dark:hover:bg-white/10 ring-1 ring-secondary-200 dark:ring-white/10'
                                                }`}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                    {timeSlots.length === 0 && (
                                        <div className="col-span-2 py-8 text-center text-sm font-black text-secondary-400 uppercase tracking-widest bg-secondary-50 dark:bg-white/5 rounded-2xl">
                                            {t('booking.noSlots')}
                                        </div>
                                    )}
                                </div>

                                <button
                                    disabled={!selectedDate || !selectedTime}
                                    onClick={() => setStep(2)}
                                    className="w-full mt-10 relative group overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-indigo transition-transform group-hover:scale-105 duration-500" />
                                    <div className="relative py-4 rounded-2xl text-white font-black text-[10px] uppercase tracking-[0.25em] flex items-center justify-center gap-3">
                                        {t('booking.nextStep')}
                                        <ArrowRight size={16} />
                                    </div>
                                </button>
                            </div>

                            {/* Booking Info Card */}
                            <div className="glass-card p-8 rounded-[2rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 bg-primary-500/5">
                                <div className="flex items-center gap-4 text-primary-600 dark:text-primary-400 font-black text-[10px] uppercase tracking-[0.2em]">
                                    <Video size={16} />
                                    {t('booking.virtualConsultation')}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 2 - Form Polish */}
                {step === 2 && (
                    <div className="max-w-2xl mx-auto glass-card p-12 rounded-[3rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-700">
                        <button onClick={() => setStep(1)} className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary-400 hover:text-primary-500 transition-colors mb-8 flex items-center gap-2">
                            <ArrowRight className="rotate-180" size={14} /> {t('common.back')}
                        </button>

                        <h3 className="text-3xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter mb-10">
                            {t('booking.provideDetails')}
                        </h3>

                        <form onSubmit={handleBooking} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                    {t('booking.topicPlaceholder')}
                                </label>
                                <textarea
                                    required
                                    placeholder={t('booking.topicDescription')}
                                    value={formData.topic}
                                    onChange={e =>
                                        setFormData({ ...formData, topic: e.target.value })
                                    }
                                    className="w-full p-6 rounded-2xl bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 resize-none font-bold text-secondary-900 dark:text-white"
                                    rows={4}
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.2em] ml-2">
                                    {t('booking.emailPlaceholder')}
                                </label>
                                <input
                                    required
                                    type="email"
                                    placeholder={t('booking.emailInputPlaceholder')}
                                    value={formData.email}
                                    onChange={e =>
                                        setFormData({ ...formData, email: e.target.value })
                                    }
                                    className="w-full p-6 rounded-2xl bg-secondary-50 dark:bg-white/5 border-none ring-1 ring-secondary-200 dark:ring-white/10 focus:ring-2 focus:ring-primary-500 outline-none transition-all duration-300 font-bold text-secondary-900 dark:text-white"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full relative group overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-indigo transition-transform group-hover:scale-105 duration-500" />
                                <div className="relative py-5 rounded-2xl text-white font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3">
                                    {isSubmitting ? t('booking.submitting') : t('booking.submit')}
                                    {!isSubmitting && <CheckCircle size={18} />}
                                </div>
                            </button>
                        </form>
                    </div>
                )}

                {/* STEP 3 - Success Overhaul */}
                {step === 3 && (
                    <div className="max-w-2xl mx-auto text-center glass-card p-16 rounded-[4rem] border-none ring-1 ring-secondary-200 dark:ring-white/10 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-700">
                        {/* Ambient Glow */}
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-green-500/10 rounded-full blur-[100px]" />

                        <div className="relative z-10 space-y-8">
                            <div className="w-24 h-24 bg-green-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 rotate-6 shadow-xl border border-green-500/20">
                                <CheckCircle className="w-12 h-12 text-green-500" />
                            </div>

                            <h3 className="text-4xl font-black text-secondary-900 dark:text-white uppercase tracking-tighter">
                                {t('booking.successTitle')}
                            </h3>
                            <p className="text-lg text-secondary-500 dark:text-secondary-400 font-medium max-w-md mx-auto leading-relaxed">
                                {t('booking.successMessage')}
                            </p>

                            <div className="bg-secondary-50 dark:bg-white/5 p-8 rounded-[2rem] max-w-md mx-auto mt-10 ring-1 ring-secondary-200/50 dark:ring-white/5">
                                <p className="text-[10px] font-black text-secondary-400 uppercase tracking-[0.3em] mb-4">{t('booking.meetingLink')}</p>
                                <a
                                    href={`https://meet.jit.si/AlhassanGamalSession-${selectedDate}-${selectedTime?.replace(':', '').replace(' ', '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary-600 dark:text-primary-400 font-mono text-sm break-all font-bold hover:underline"
                                >
                                    {`meet.jit.si/AlhassanGamalSession-${selectedDate}-${selectedTime?.replace(':', '').replace(' ', '')}`}
                                </a>
                            </div>

                            <div className="flex justify-center pt-10">
                                <a
                                    href={`https://meet.jit.si/AlhassanGamalSession-${selectedDate}-${selectedTime?.replace(':', '').replace(' ', '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative px-10 py-5 bg-secondary-900 dark:bg-white text-white dark:text-black rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all hover:scale-105 shadow-2xl"
                                >
                                    <span className="flex items-center gap-3">
                                        <Video size={20} />
                                        {t('booking.joinMeeting')}
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section >
    );
};

export default Booking;

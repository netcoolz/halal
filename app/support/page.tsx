"use client";

import Link from "next/link";
import { useState } from "react";
import { Cairo, Inter } from "next/font/google";
import { 
  Headphones, Mail, Phone, MessageCircle, Clock, ArrowRight, ArrowLeft, Globe, Send, CheckCircle2 
} from "lucide-react";

const cairo = Cairo({ 
  subsets: ["arabic"], 
  weight: ["400", "600", "700", "900"],
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: 'swap',
});

export default function SupportPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000); // إخفاء رسالة النجاح بعد 5 ثوانٍ
  };

  // بيانات التواصل الرسمية والفعالة للمشروع
  const contactInfo = {
    phone: "+96597944003",
    whatsappUrl: "https://wa.me/96597944003",
    email: "admin@kuwaitshows.com"
  };

  const t = {
    ar: {
      backHome: "العودة إلى الصفحة الرئيسية",
      appName: "تطبيق حلال",
      companyPlatform: "أحد منصات شركة Trade",
      pageTitle: "مركز الدعم الفني",
      pageDesc: "نحن هنا لمساعدتك في حل أي مشكلة تواجهك أثناء البيع، الشراء أو المزايدة.",
      quickContact: "قنوات التواصل السريع",
      callUs: "اتصال مباشر",
      chatWhatsapp: "محادثة واتساب",
      sendEmail: "البريد الإلكتروني",
      responseTime: "وقت الاستجابة المتوقع",
      hours24: "خلال 24 ساعة كحد أقصى",
      
      formTitle: "إرسال تذكرة دعم فني",
      formName: "الاسم الكامل",
      formEmail: "البريد الإلكتروني",
      formPhone: "رقم الهاتف الفعال",
      formMsg: "تفاصيل المشكلة أو الاستفسار",
      formBtn: "إرسال الطلب",
      successMsg: "تم إرسال تذكرتك بنجاح! سيتواصل معك فريق الدعم الفني قريباً.",
      
      footerCopyright: "مركز الدعم الفني — منصة حلال+ جميع الحقوق محفوظة لشركة TradeX ©"
    },
    en: {
      backHome: "Back to Home Page",
      appName: "Halal App",
      companyPlatform: "A platform by Trade",
      pageTitle: "Technical Support Center",
      pageDesc: "We are here to help you solve any issues you encounter while buying, selling, or bidding.",
      quickContact: "Quick Contact Channels",
      callUs: "Direct Call",
      chatWhatsapp: "WhatsApp Chat",
      sendEmail: "Official Email",
      responseTime: "Expected Response Time",
      hours24: "Within 24 hours maximum",
      
      formTitle: "Submit a Support Ticket",
      formName: "Full Name",
      formEmail: "Email Address",
      formPhone: "Active Phone Number",
      formMsg: "Issue Details / Inquiry",
      formBtn: "Submit Ticket",
      successMsg: "Your ticket has been submitted successfully! Our support team will contact you shortly.",
      
      footerCopyright: "Technical Support Center — Halal+ Platform All Rights Reserved by TradeX ©"
    }
  }[lang];

  return (
    <div 
      className={`min-h-screen bg-[#FBFBFE] text-[#0B2545] py-20 px-6 ${lang === "ar" ? cairo.className : inter.className}`} 
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="max-w-5xl mx-auto">
        
        {/* هيدر التحكم باللغة وزر العودة */}
        <div className="flex justify-between items-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-[#F37021] font-bold hover:underline transition-all group">
            {lang === "ar" ? <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /> : <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />}
            {t.backHome}
          </Link>

          <button onClick={toggleLang} className="text-[#0B2545] hover:text-[#F37021] flex items-center gap-2 font-black text-sm bg-white shadow-sm border border-gray-100 px-4 py-2.5 rounded-xl transition-all">
            <Globe size={16} className="text-[#F37021]" />
            {lang === "ar" ? "English" : "العربية"}
          </button>
        </div>

        {/* سكشن إبراز الشعار والثيم */}
        <div className="text-center mb-16">
          <div className="flex flex-col items-center justify-center mb-6">
            <span className="text-4xl md:text-5xl font-black text-[#0B2545] flex items-center gap-0.5 tracking-tight">
              {t.appName}<span className="text-[#F37021] font-black text-5xl md:text-6xl leading-none relative bottom-[4px]">+</span>
            </span>
            <span className="text-xs font-bold text-gray-500 mt-2 tracking-widest uppercase bg-gray-100 px-4 py-1.5 rounded-full">
              {t.companyPlatform}<span className="text-[#F37021] font-black">X</span>
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-[#0B2545] flex items-center justify-center gap-3">
            <Headphones size={32} className="text-[#F37021]" /> {t.pageTitle}
          </h1>
          <p className="text-gray-500 font-medium max-w-xl mx-auto mt-4 text-md leading-relaxed">{t.pageDesc}</p>
          <div className="h-1.5 w-20 bg-[#F37021] mx-auto rounded-full mt-6" />
        </div>

        {/* شبكة محتوى الدعم الفني */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* العمود الأول: قنوات التواصل السريع */}
          <div className="space-y-6 lg:col-span-1">
            <h2 className="text-xl font-black border-b border-gray-100 pb-3 flex items-center gap-2">
              <Clock size={20} className="text-[#F37021]" /> {t.quickContact}
            </h2>

            {/* بطاقة الاتصال */}
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="p-3.5 bg-[#0B2545] text-white rounded-xl group-hover:bg-[#F37021] transition-colors">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-gray-400 uppercase">{t.callUs}</h4>
                <p className="font-black text-md mt-0.5" dir="ltr">{contactInfo.phone}</p>
              </div>
            </a>

            {/* بطاقة الواتساب */}
            <a href={contactInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="p-3.5 bg-[#25D366] text-white rounded-xl group-hover:scale-105 transition-transform">
                <MessageCircle size={22} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-gray-400 uppercase">{t.chatWhatsapp}</h4>
                <p className="font-black text-md mt-0.5 text-[#25D366]">{t.chatWhatsapp}</p>
              </div>
            </a>

            {/* بطاقة البريد الإلكتروني */}
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="p-3.5 bg-[#FBFBFE] text-[#F37021] rounded-xl border border-gray-100 shadow-inner">
                <Mail size={22} />
              </div>
              <div className="overflow-hidden">
                <h4 className="font-bold text-xs text-gray-400 uppercase">{t.sendEmail}</h4>
                <p className="font-bold text-sm mt-0.5 truncate text-gray-700">{contactInfo.email}</p>
              </div>
            </a>

            {/* مؤشر وقت الاستجابة */}
            <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl text-amber-900 text-sm font-semibold flex items-center gap-3">
              <Clock size={20} className="text-amber-600 shrink-0" />
              <div>
                <span className="block text-xs text-amber-700 font-bold">{t.responseTime}</span>
                {t.hours24}
              </div>
            </div>
          </div>

          {/* العمود الثاني: نموذج إرسال التذاكر */}
          <div className="bg-white p-8 md:p-10 rounded-[35px] shadow-xl border border-gray-100 lg:col-span-2">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 text-[#0B2545]">
              {t.formTitle}
            </h2>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-6 rounded-2xl flex items-start gap-3 font-bold animate-fadeIn">
                <CheckCircle2 size={24} className="text-emerald-600 shrink-0 mt-0.5" />
                <p>{t.successMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-gray-500 uppercase">{t.formName}</label>
                    <input required type="text" className="w-full bg-[#FBFBFE] border border-gray-200 rounded-xl px-4 py-3.5 outline-none font-bold text-sm focus:border-[#F37021] transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-gray-500 uppercase">{t.formEmail}</label>
                    <input required type="email" className="w-full bg-[#FBFBFE] border border-gray-200 rounded-xl px-4 py-3.5 outline-none font-bold text-sm focus:border-[#F37021] transition-colors" dir="ltr" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-black text-gray-500 uppercase">{t.formPhone}</label>
                  <input required type="tel" className="w-full bg-[#FBFBFE] border border-gray-200 rounded-xl px-4 py-3.5 outline-none font-bold text-sm focus:border-[#F37021] transition-colors" dir="ltr" placeholder="+965..." />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-black text-gray-500 uppercase">{t.formMsg}</label>
                  <textarea required rows={5} className="w-full bg-[#FBFBFE] border border-gray-200 rounded-xl px-4 py-3.5 outline-none font-bold text-sm focus:border-[#F37021] transition-colors resize-none"></textarea>
                </div>

                <button type="submit" className="w-full bg-[#F37021] text-white py-4 rounded-xl font-black text-md hover:bg-[#0B2545] transition-all shadow-lg shadow-[#F37021]/20 flex items-center justify-center gap-2 group">
                  {t.formBtn}
                  <Send size={18} className={`transition-transform ${lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* الفوتر مدمج بالهوية والبريد الرسمي */}
        <div className="text-center mt-16 text-gray-400 text-xs font-semibold">
          <p>{t.footerCopyright} {new Date().getFullYear()}</p>
        </div>

      </div>
    </div>
  );
}
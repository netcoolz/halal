"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion"; 
import { Cairo, Inter } from "next/font/google";
import { 
  Search, Plus, Stethoscope, Wheat, Sparkles, MessageCircle, UserPlus, Globe, ShieldCheck, X, Bell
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

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 }, // تم تقليل القفزة العمودية لراحة العين
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const [showComingSoon, setShowComingSoon] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const handleActionClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setShowComingSoon(true);
  };

  // بيانات التواصل الثابتة والمحدثة
  const contactInfo = {
    phone: "+96597944003",
    whatsappUrl: "https://wa.me/96597944003",
    email: "admin@kuwaitshows.com"
  };

  const t = {
    ar: {
      appName: "تطبيق حلال",
      premium: "Premium Market",
      addAd: "أضف إعلانك",
      platform: "المنصة الأولى المعتمدة لنوادر الحلال",
      title1: "عالم الحلال+",
      title2: "بين يديك",
      searchPlaceholder: "شنو تدور عليه اليوم؟ (خيل، إبل، أعلاف...)",
      searchBtn: "بحث",
      marketTitle: "سوق الحلال",
      liveAuctions: "المزادات الحية",
      live: "مباشر",
      enterAuction: "دخول المزايدة",
      suppliesTitle: "مستلزمات الحلال",
      browseNow: "تصفح الآن ←",
      footerDesc: "خيارك الأول والوحيد لنوادر الحلال والمزادات الحية والمستلزمات.",
      premiumMarket: "Premium Market",
      verified: "Verified Platform",
      contactUs: "تواصل معنا",
      whatsapp: "واتساب",
      call: "اتصال",
      privacy: "الخصوصية",
      terms: "الشروط",
      support: "الدعم الفني",
      login: "تسجيل الدخول",
      comingSoonTitle: "سيتم الافتتاح قريباً",
      comingSoonDesc: "نعمل حالياً على إطلاق هذا القسم بكامل ميزاته الفخمة لخدمتكم. ترقبونا قريباً!",
      close: "إغلاق",
      cats: {
        market: "سوق الحلال",
        auctions: "المزادات",
        supplies: "المستلزمات"
      }
    },
    en: {
      appName: "Halal App",
      premium: "Premium Market",
      addAd: "Add Your Ad",
      platform: "The Premier Certified Platform For Halal",
      title1: "The World of Halal+",
      title2: "In Your Hands",
      searchPlaceholder: "What are you looking for? (Horse, Camel, Feed...)",
      searchBtn: "Search",
      marketTitle: "Halal Market",
      liveAuctions: "Live Auctions",
      live: "Live",
      enterAuction: "Enter Auction",
      suppliesTitle: "Halal Supplies",
      browseNow: "Browse Now →",
      footerDesc: "Your premier destination for rare Halal, live auctions, and premium supplies.",
      premiumMarket: "Premium Market",
      verified: "Verified Platform",
      contactUs: "Contact Us",
      whatsapp: "WhatsApp",
      call: "Call",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      support: "Technical Support",
      login: "Login / Register",
      comingSoonTitle: "Coming Soon",
      comingSoonDesc: "We are currently working on launching this section with all its premium features. Stay tuned!",
      close: "Close",
      cats: {
        market: "Halal Market",
        auctions: "Auctions",
        supplies: "Supplies"
      }
    }
  }[lang];

  return (
    <div className={`min-h-screen bg-[#FBFBFE] text-[#0B2545] selection:bg-[#F37021] selection:text-white ${lang === "ar" ? cairo.className : inter.className}`} dir={lang === "ar" ? "rtl" : "ltr"}>
      
      {/* === صندوق الإعلان المنبثق التفاعلي (Coming Soon Modal) === */}
      <AnimatePresence>
        {showComingSoon && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-[#0B2545]/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[25px] border-2 border-[#F37021]/20 p-8 max-w-md w-full text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#F37021]/10 rounded-full blur-xl" />
              <button 
                onClick={() => setShowComingSoon(false)}
                className={`absolute top-4 ${lang === "ar" ? "left-4" : "right-4"} text-gray-400 hover:text-[#0B2545] transition-colors`}
              >
                <X size={20} />
              </button>
              <div className="mx-auto w-14 h-14 bg-[#F37021]/10 text-[#F37021] rounded-full flex items-center justify-center mb-4 animate-bounce">
                <Bell size={26} />
              </div>
              <h3 className="text-xl font-black text-[#0B2545] mb-2">{t.comingSoonTitle}</h3>
              <p className="text-gray-500 font-semibold text-sm leading-relaxed mb-6">{t.comingSoonDesc}</p>
              <button 
                onClick={() => setShowComingSoon(false)}
                className="w-full bg-[#0B2545] hover:bg-[#F37021] text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                {t.close}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* === السوشيال ميديا الثابتة === */}
      <div className={`fixed ${lang === "ar" ? "left-4" : "right-4"} top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-4`}>
        <motion.a 
          whileHover={{ scale: 1.1, x: lang === "ar" ? 3 : -3 }} 
          href={contactInfo.whatsappUrl} 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-3.5 rounded-xl shadow-xl flex items-center justify-center border border-white/10"
        >
          <MessageCircle size={20} />
        </motion.a>
      </div>

      {/* === 1. NAVBAR === */}
      <nav className={`fixed w-full transition-all duration-300 z-[100] ${isScrolled ? "bg-[#0B2545] shadow-xl py-2.5" : "bg-transparent py-4"}`}>
        <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex flex-col">
              <span className="text-xl md:text-2xl font-black text-white flex items-center gap-0.5">
                {t.appName}<span className="text-[#F37021] font-black text-2xl md:text-3xl leading-none relative bottom-[1px]">+</span>
              </span>
              <span className="text-[8px] font-bold text-gray-300 mt-0.5 opacity-90 tracking-wide">
                {lang === "ar" ? (
                  <>أحد منصات شركة Trade<span className="text-[#F37021] font-black">X</span></>
                ) : (
                  <>A Trade<span className="text-[#F37021] font-black">X</span> Company Platform</>
                )}
              </span>
          </Link>

          <div className="flex items-center gap-3">
            <button onClick={toggleLang} className="text-white hover:text-[#F37021] flex items-center gap-1 font-bold text-xs bg-white/10 px-2.5 py-1.5 rounded-lg transition-all">
              <Globe size={14} />
              {lang === "ar" ? "EN" : "عربي"}
            </button>

            <Link href="/auth/login" className="text-white hover:text-[#F37021] flex items-center gap-1.5 font-bold text-xs bg-white/5 border border-white/10 px-3 py-2 rounded-lg transition-all">
              <UserPlus size={16} />
              <span className="hidden sm:inline">{t.login}</span>
            </Link>

            <motion.button 
              whileHover={{ scale: 1.03 }}
              onClick={() => handleActionClick()}
              className="bg-[#F37021] text-white px-4 py-2 rounded-lg font-black text-xs shadow-md shadow-[#F37021]/20 hidden md:flex items-center gap-1.5"
            >
              <Plus size={16} /> {t.addAd}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* === 2. HERO SECTION === */}
      <section className="relative h-[75vh] flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/hero3.png" fill alt="Hero" className="object-cover" priority />
          <div className={`absolute inset-0 bg-gradient-to-r ${lang === "ar" ? "from-[#0B2545] via-[#0B2545]/75 to-transparent" : "from-transparent via-[#0B2545]/75 to-[#0B2545]"}`}></div>
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full">
          <div className={`max-w-xl ${lang === "ar" ? "text-right" : "text-left"}`}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-1.5 bg-[#F37021] px-3 py-1 rounded-full mb-4 border border-white/10 shadow-md">
              <ShieldCheck size={12} className="text-white" />
              <span className="text-white text-[9px] font-black uppercase tracking-wider">{t.platform}</span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-[1.15] drop-shadow-lg">
              {lang === "ar" ? (
                <>عالم حلال<span className="text-[#F37021] relative -top-1">+</span></>
              ) : (
                <>World of Halal<span className="text-[#F37021] relative -top-1">+</span></>
              )}
              <br/> <span className="text-[#F37021]">{t.title2}</span>
            </h1>
            
            {/* بار البحث المصغر والرشيق */}
            <div className="relative z-50 flex flex-col sm:flex-row bg-white/95 backdrop-blur-sm p-2 rounded-[18px] shadow-xl max-w-xl mt-6 border border-[#F37021]/20">
              <div className="flex-grow flex items-center px-3 py-2">
                <Search className="text-[#0B2545] mx-1.5 opacity-40" size={20} />
                <input type="text" placeholder={t.searchPlaceholder} className="w-full bg-transparent outline-none text-[#0B2545] font-bold text-sm placeholder:text-gray-400" />
              </div>
              <button onClick={() => handleActionClick()} className="bg-[#F37021] text-white px-6 py-2.5 rounded-[12px] font-black text-sm hover:bg-[#0B2545] transition-all duration-300 shadow-md">
                {t.searchBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* === 4. الكروت الرئيسية === */}
      <section className="relative z-30 -mt-14 pb-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mainCats(t).map((cat, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }}>
                <button 
                  onClick={() => handleActionClick()} 
                  className="w-full text-center group block relative h-[160px] rounded-[24px] overflow-hidden shadow-xl border-2 border-white bg-[#0B2545]"
                >
                  <Image src={cat.img} fill alt={cat.title} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#0B2545]/20 to-transparent" />
                  <div className="absolute bottom-5 inset-x-0 text-center text-white font-black text-xl group-hover:text-[#F37021] transition-colors">
                    {cat.title}
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 5. سكشن الحلال === */}
      <section id="market" className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-10">
             <h2 className="text-2xl md:text-3xl font-black text-[#0B2545] mb-2">{t.marketTitle}</h2>
             <div className="h-1 w-14 bg-[#F37021] mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {allSubCategories.map((sub, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -4 }}
                onClick={() => handleActionClick()}
                className="group flex flex-col items-center bg-[#FBFBFE] p-5 rounded-[20px] border border-gray-150 hover:border-[#F37021] hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden mb-3 shadow-sm border-2 border-white">
                  <Image src={sub.img} fill alt={sub.name} className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h4 className="font-black text-md text-[#0B2545] group-hover:text-[#F37021] transition-colors">{sub.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 6. سكشن المزادات === */}
      <section id="auctions" className="py-16 bg-[#0B2545] rounded-[30px] mx-4 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl font-black mb-10 italic">{t.liveAuctions}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {auctionRooms.map((auc, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[24px] p-6 hover:bg-white/10 transition-all group shadow-lg"
              >
                <div className="relative h-36 rounded-[16px] overflow-hidden mb-5 shadow-md">
                  <Image src={auc.img} fill alt={auc.title} className="object-cover opacity-75 group-hover:opacity-100 transition-all duration-500" />
                  <div className={`absolute top-3 ${lang === "ar" ? "left-3" : "right-3"} bg-red-600 px-2.5 py-1 rounded-lg text-[8px] font-black flex items-center gap-1.5 animate-pulse uppercase`}>
                    <span className="w-1.5 h-1.5 bg-white rounded-full" /> {t.live}
                  </div>
                </div>
                <h4 className="text-lg font-black mb-5">{auc.title}</h4>
                <button onClick={() => handleActionClick()} className="w-full py-2.5 bg-[#F37021] rounded-xl font-black text-xs hover:bg-white hover:text-[#0B2545] transition-all shadow-md">
                  {t.enterAuction}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 7. سكشن المستلزمات === */}
      <section id="supplies" className="py-16 bg-[#FBFBFE]">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-[#0B2545] mb-10">{t.suppliesTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supplyTypes.map((sup, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.02 }}
                onClick={() => handleActionClick()}
                className="bg-white p-8 rounded-[24px] shadow-sm hover:shadow-xl border border-gray-100 transition-all group flex flex-col items-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-[#F8F9FA] rounded-[16px] flex items-center justify-center mb-5 text-[#0B2545] group-hover:bg-[#F37021] group-hover:text-white transition-all">
                  {sup.icon}
                </div>
                <h4 className="text-xl font-black text-[#0B2545] mb-2">{sup.name}</h4>
                <div className="text-[#F37021] font-black text-xs transition-transform uppercase tracking-wider">{t.browseNow}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 8. الفوتر الفخم المصغر === */}
      <footer className="bg-[#050B14] text-white pt-16 pb-8 rounded-t-[30px] shadow-2xl">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 pb-12 border-b border-white/5">
            <div className={`text-sm ${lang === "ar" ? "text-right" : "text-left"}`}>
              <h3 className="text-2xl md:text-3xl font-black mb-1.5 text-white uppercase tracking-tight flex items-center gap-0.5">
                {lang === "ar" ? (
                  <>تطبيق حلال<span className="text-[#F37021] font-black text-3xl relative bottom-[2px]">+</span></>
                ) : (
                  <>Halal App<span className="text-[#F37021] font-black text-3xl relative bottom-[2px]">+</span></>
                )}
              </h3>
              <p className="text-[#F37021] font-black text-xs mb-3 uppercase tracking-wider">
                {lang === "ar" ? (
                  <span className="text-gray-400 font-bold">أحد منصات شركة </span>
                ) : (
                  <span className="text-gray-400 font-bold">A platform by </span>
                )}
                Trade<span className="text-[#F37021]">X</span>
              </p>
              
              <p className="text-gray-400 font-semibold max-w-sm text-sm leading-relaxed mb-4">{t.footerDesc}</p>
              
              <p className="text-gray-400 text-xs font-semibold mb-4">
                Email: <a href={`mailto:${contactInfo.email}`} className="text-white hover:text-[#F37021] transition-colors">{contactInfo.email}</a>
              </p>

              <div className="flex gap-2">
                <div className="bg-white/5 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-wider uppercase">{t.premiumMarket}</div>
                <div className="bg-white/5 px-3 py-1.5 rounded-lg text-[9px] font-black tracking-wider uppercase text-[#F37021]">{t.verified}</div>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-4">
              <span className="font-black text-white text-lg tracking-wide underline decoration-[#F37021] decoration-2 underline-offset-4">{t.contactUs}</span>
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href={contactInfo.whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#F37021] px-6 py-3 rounded-xl font-black text-white text-sm hover:bg-white hover:text-[#0B2545] transition-all shadow-md text-center"
                >
                  {t.whatsapp}
                </a>
                <a 
                  href={`tel:${contactInfo.phone}`} 
                  className="bg-white/10 px-6 py-3 rounded-xl font-black text-white text-sm hover:bg-[#F37021] transition-all border border-white/10 shadow-md text-center"
                >
                  {t.call}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 font-bold text-[10px] tracking-widest uppercase">
              © {new Date().getFullYear()} HALAL+ - BY TRADEX
            </p>
            <div className="flex gap-6 text-gray-500 font-black text-[10px] uppercase tracking-wider">
               <Link href="/privacy" className="hover:text-[#F37021] transition-colors">{t.privacy}</Link>
               <Link href="/terms" className="hover:text-[#F37021] transition-colors">{t.terms}</Link>
               <Link href="/support" className="hover:text-[#F37021] transition-colors">{t.support}</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const mainCats = (t: any) => [
  { title: t.cats.market, desc: "بيع وشراء مباشر", img: "/buy.png", link: "#market" },
  { title: t.cats.auctions, desc: "مزايدات حية ومباشرة", img: "/auction.png", link: "#auctions" },
  { title: t.cats.supplies, desc: "رعاية كاملة لحلالك", img: "/sell.png", link: "#supplies" }
];

const allSubCategories = [
  { name: "خيل", img: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?q=80&w=400" },
  { name: "إبل مزاين", img: "/camel.png" },
  { name: "اغنام", img: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?q=80&w=400" },
  { name: "صقور حر", img: "/falcon.png" },
  { name: "أبقار", img: "/cow.png" },
  { name: "طيور", img: "/birds.png" },
  { name: "كلاب", img: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400" },
  { name: "قطط", img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=400" }
];

const auctionRooms = [
  { title: "مزاد الخيل", img: "/horse.jpg" },
  { title: "مزاد الغنم", img: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?q=80&w=400" },
  { title: "مزاد الإبل", img: "/camel.png" }
];

const supplyTypes = [
  { name: "أدوية ورعاية", icon: <Stethoscope size={36} /> },
  { name: "أعلاف", icon: <Wheat size={36} /> },
  { name: "إكسسوارات", icon: <Sparkles size={36} /> }
];
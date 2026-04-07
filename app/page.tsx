"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
// أضفنا Variants هنا لحل مشكلة النوع
import { motion, Variants } from "framer-motion"; 
import { Cairo } from "next/font/google";
import { 
  Search, Menu, X, Gavel, ShoppingBag, ShieldCheck, Heart, 
  MapPin, Plus, Stethoscope, Wheat, Sparkles, MessageCircle, Share2
} from "lucide-react";

const cairo = Cairo({ 
  subsets: ["arabic"], 
  weight: ["400", "600", "700", "900"],
  display: 'swap',
});

// إعدادات الأنيميشن مع تحديد النوع (Variants) لحل مشكلة الـ TypeScript
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: "easeOut" // الآن سيقبلها المحرك كقيمة مدعومة
    } 
  }
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`min-h-screen bg-[#FBFBFE] text-[#0B2545] selection:bg-[#F37021] selection:text-white ${cairo.className}`} dir="rtl">
      
      {/* === السوشيال ميديا الثابتة === */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-5">
        <motion.a whileHover={{ scale: 1.2, x: 5 }} href="#" className="bg-[#25D366] text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center border border-white/20">
          <MessageCircle size={24} />
        </motion.a>
        <motion.a whileHover={{ scale: 1.2, x: 5 }} href="#" className="bg-[#E4405F] text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center border border-white/20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
        </motion.a>
        <motion.a whileHover={{ scale: 1.2, x: 5 }} href="#" className="bg-[#1877F2] text-white p-4 rounded-2xl shadow-2xl flex items-center justify-center border border-white/20">
          <Share2 size={24} />
        </motion.a>
      </div>

      {/* === 1. NAVBAR === */}
      <nav className={`fixed w-full transition-all duration-500 z-[100] ${
        isScrolled ? "bg-[#0B2545] shadow-2xl py-3" : "bg-transparent py-6"
      }`}>
        <div className="max-w-[1300px] mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex flex-col">
              <span className="text-2xl md:text-3xl font-black text-white">
                تطبيق <span className="text-[#F37021]">حلال</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-[#F37021] uppercase">Premium Market</span>
          </Link>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="bg-[#F37021] text-white px-8 py-2.5 rounded-xl font-black shadow-lg shadow-[#F37021]/40 hidden md:flex items-center gap-2"
          >
            <Plus size={18} /> أضف إعلانك
          </motion.button>
        </div>
      </nav>

      {/* === 2. HERO SECTION === */}
      <section className="relative h-[85vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
         <Image 
          src="/hero3.png" 
          fill 
          alt="Hero" 
          className="object-cover" 
          priority 
        />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1300px] mx-auto px-6 w-full">
          <div className="max-w-2xl text-right">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-[#F37021] px-4 py-1.5 rounded-full mb-6 border border-white/20 shadow-xl">
              <ShieldCheck size={14} className="text-white" />
              <span className="text-white text-[10px] font-black uppercase tracking-widest">المنصة الأولى المعتمدة بالكويت</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-black text-white mb-8 leading-[1.1] drop-shadow-2xl"
            >
              عالم الحلال <br/> <span className="text-[#F37021]">بين يديك</span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="relative z-50 flex flex-col md:flex-row bg-white/95 backdrop-blur-md p-3 rounded-[25px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] max-w-2xl mt-10 border-2 border-[#F37021]/30"
            >
              <div className="flex-grow flex items-center px-5 py-4">
                <Search className="text-[#0B2545] ml-4 opacity-50" size={26} />
                <input type="text" placeholder="شنو تدور عليه اليوم؟ (خيل، إبل، أعلاف...)" className="w-full bg-transparent outline-none text-[#0B2545] font-black text-xl placeholder:text-gray-400" />
              </div>
              <button className="bg-[#F37021] text-white px-12 py-5 rounded-[18px] font-black text-xl hover:bg-[#0B2545] transition-all duration-300 shadow-xl">
                بحث
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === 4. الكروت الرئيسية === */}
      <section className="relative z-30 -mt-20 pb-24">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mainCats.map((cat, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -12 }}>
                <Link href={cat.link} className="group block relative h-[220px] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
                  <Image src={cat.img} fill alt={cat.title} className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-8 inset-x-0 text-center text-white font-black text-3xl group-hover:text-[#F37021] transition-colors">
                    {cat.title}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 5. سكشن الحلال (كروت ميني) === */}
      <section id="market" className="py-24 bg-white">
        <div className="max-w-[1300px] mx-auto px-6">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" className="text-center mb-16">
             <h2 className="text-4xl font-black text-[#0B2545] mb-4">سوق الحلال</h2>
             <div className="h-2 w-20 bg-[#F37021] mx-auto rounded-full" />
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {allSubCategories.map((sub, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }}
                className="group flex flex-col items-center bg-[#FBFBFE] p-6 rounded-[35px] border border-gray-100 hover:border-[#F37021] hover:shadow-2xl transition-all"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden mb-5 shadow-inner border-4 border-white">
                  <Image src={sub.img} fill alt={sub.name} className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h4 className="font-black text-xl text-[#0B2545] group-hover:text-[#F37021] transition-colors">{sub.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 6. سكشن المزادات === */}
      <section id="auctions" className="py-24 bg-[#0B2545] rounded-[60px] mx-4 text-white shadow-3xl relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto px-6 text-center relative z-10">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-5xl font-black mb-20 italic">المزادات الحية</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {auctionRooms.map((auc, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[45px] p-8 hover:bg-white/10 transition-all group shadow-2xl"
              >
                <div className="relative h-48 rounded-[30px] overflow-hidden mb-8 shadow-2xl">
                  <Image src={auc.img} fill alt={auc.title} className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute top-4 left-4 bg-red-600 px-4 py-2 rounded-xl text-[10px] font-black flex items-center gap-2 animate-pulse uppercase">
                    <span className="w-2 h-2 bg-white rounded-full" /> مباشر
                  </div>
                </div>
                <h4 className="text-2xl font-black mb-8">{auc.title}</h4>
                <button className="w-full py-4 bg-[#F37021] rounded-2xl font-black hover:bg-white hover:text-[#0B2545] transition-all shadow-xl">
                  دخول المزايدة
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 7. سكشن المستلزمات === */}
      <section id="supplies" className="py-24 bg-[#FBFBFE]">
        <div className="max-w-[1300px] mx-auto px-6 text-center">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" className="text-4xl font-black text-[#0B2545] mb-20">مستلزمات الحلال</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {supplyTypes.map((sup, i) => (
              <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.03 }}
                className="bg-white p-12 rounded-[45px] shadow-sm hover:shadow-2xl border border-gray-100 transition-all group flex flex-col items-center"
              >
                <div className="w-24 h-24 bg-[#F8F9FA] rounded-[30px] flex items-center justify-center mb-8 text-[#0B2545] group-hover:bg-[#F37021] group-hover:text-white transition-all">
                  {sup.icon}
                </div>
                <h4 className="text-3xl font-black text-[#0B2545] mb-4">{sup.name}</h4>
                <div className="text-[#F37021] font-black text-sm cursor-pointer group-hover:translate-x-[-5px] transition-transform uppercase tracking-widest">تصفح الآن ←</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === 8. الفوتر الفخم === */}
      <footer className="bg-[#050B14] text-white pt-24 pb-12 rounded-t-[60px] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-[1300px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 pb-20 border-b border-white/5">
            <div className="text-right">
              <h3 className="text-4xl font-black mb-6 text-white uppercase tracking-tighter">تطبيق <span className="text-[#F37021]">حلال</span></h3>
              <p className="text-gray-400 font-bold max-w-sm text-lg leading-relaxed italic mb-8">خيارك الأول والوحيد لنوادر الحلال في دولة الكويت.</p>
              <div className="flex gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-xs font-black tracking-widest uppercase">Kuwait Market</div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-xs font-black tracking-widest uppercase text-[#F37021]">Verified Platform</div>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-8">
              <span className="font-black text-white text-2xl tracking-wide underline decoration-[#F37021] decoration-4 underline-offset-8">تواصل معنا</span>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="bg-[#F37021] px-10 py-5 rounded-2xl font-black text-white text-lg hover:bg-white hover:text-[#0B2545] transition-all shadow-xl shadow-[#F37021]/20">
                  واتساب
                </a>
                <a href="#" className="bg-white/10 px-10 py-5 rounded-2xl font-black text-white text-lg hover:bg-[#F37021] transition-all border border-white/10 shadow-xl">
                  اتصال
                </a>
              </div>
            </div>
          </div>

          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-gray-500 font-bold text-xs tracking-[0.4em] uppercase">
              © {new Date().getFullYear()} HALAL KUWAIT - ELITE PLATFORM
            </p>
            <div className="flex gap-12 text-gray-500 font-black text-xs uppercase tracking-[0.2em]">
               <Link href="#" className="hover:text-[#F37021] transition-colors">الخصوصية</Link>
               <Link href="#" className="hover:text-[#F37021] transition-colors">الشروط</Link>
               <Link href="#" className="hover:text-[#F37021] transition-colors">الدعم الفني</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// البيانات الثابتة
const mainCats = [
  { title: "سوق الحلال", desc: "بيع وشراء مباشر", img: "/buy.png", link: "#market" },
  { title: "المزادات", desc: "مزايدات حية ومباشرة", img: "/auction.png", link: "#auctions" },
  { title: "المستلزمات", desc: "رعاية كاملة لحلالك", img: "/sell.png", link: "#supplies" }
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
  { name: "أدوية ورعاية", icon: <Stethoscope size={48} /> },
  { name: "أعلاف", icon: <Wheat size={48} /> },
  { name: "إكسسوارات", icon: <Sparkles size={48} /> }
];
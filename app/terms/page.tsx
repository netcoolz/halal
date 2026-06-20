"use client";

import Link from "next/link";
import { useState } from "react";
import { Cairo, Inter } from "next/font/google";
import { Scale, ShieldAlert, BadgeCheck, FileText, ArrowRight, ArrowLeft, Gavel, Handshake, Globe } from "lucide-react";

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

export default function TermsPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  // النصوص المترجمة للشروط والأحكام
  const t = {
    ar: {
      backHome: "العودة إلى الصفحة الرئيسية",
      appName: "تطبيق حلال",
      companyPlatform: "أحد منصات شركة Trade",
      pageTitle: "اتفاقية الشروط والأحكام",
      disclaimerTitle: "إقرأ وإخلاء مسؤولية حاسم",
      disclaimerText: "يقر المستخدم بموافقته التامة على أن منصة حلال+ هي مجرد وسيط إعلاني إلكتروني يتيح للمستخدمين عرض \"الحلال\" والمستلزمات والمزادات، ولا تمثل المنصة طرفاً في أي معاملة تجارية.",
      disclaimerHighlight: "يقع عبء فحص الحلال، والتأكد من سلامته وصحته وخلوه من العيوب، والتحقق من مصداقية الطرف الآخر، وإجراء التحويلات المالية على عاتق البائع والمشتري والمزايد بشكل كامل ومباشر دون أدنى مسؤولية على شركة TradeX.",
      
      term1Title: "1. شروط أهلية الحساب",
      term1Desc: "يجب ألا يقل عمر المستخدم عن السن القانوني لإبرام العقود والبيع والشراء. ويلتزم المستخدم بتقديم بيانات صحيحة ومحدثة (الاسم ورقم الهاتف والبريد الإلكتروني الفعال) عند التسجيل، ويتحمل المسؤولية الكاملة عن كافة الأنشطة التي تتم عبر حسابه.",
      
      term2Title: "2. ضوابط إعلانات البيع والمزادات",
      term2Desc: "يلتزم المعلن أو صاحب المزاد بامتلاكه الفعلي والشرعي للسلعة أو الحلال المعروض، وبتقديم وصف دقيق وصور حقيقية تعكس الحالة الواقعية. يُحظر تماماً نشر إعلانات مضللة، وهمية، أو التلاعب بالأسعار والمزايدات عبر حسابات وهمية، وتحتفظ المنصة بحق حظر هذه الحسابات فوراً.",
      
      term3Title: "3. التداولات والتحويلات المالية",
      term3Desc: "المنصة لا تقدم خدمات دفع أو بوابات مالية لتحصيل أثمان الحلال أو السلع المعروضة، ولا تتقاضى عمولات عن البيع المباشر إلا إذا تم الإعلان عن خدمات وساطة اختيارية موثقة ومعلنة صراحةً. وبالتالي، فإن طرق الدفع والتسليم يتم الاتفاق عليها بين الأطراف بشكل مستقل تماماً.",
      
      term4Title: "4. التعديل على الشروط والأحكام",
      term4Desc: "تمتلك شركة TradeX بصفتها المالك لمنصة حلال+ الحق الكامل في تعديل أو تحديث هذه الشروط في أي وقت تراه مناسباً لتطوير المشروع وحماية المستخدمين. يعتبر استمرار استخدامك للموقع والتطبيق بمثابة موافقة صريحة منك على الشروط المحدثة.",
      
      footerCopyright: "اتفاقية شروط الاستخدام — منصة حلال+ جميع الحقوق محفوظة لشركة TradeX ©",
      footerContact: "لأي استفسارات قانونية أو تجارية، تواصل معنا عبر:"
    },
    en: {
      backHome: "Back to Home Page",
      appName: "Halal App",
      companyPlatform: "A platform by Trade",
      pageTitle: "Terms & Conditions Agreement",
      disclaimerTitle: "Crucial Disclaimer & Acknowledgment",
      disclaimerText: "The user fully acknowledges and agrees that Halal+ platform is purely an electronic advertising intermediary allowing users to showcase 'Halal', supplies, and auctions. The platform is not a party to any commercial transaction.",
      disclaimerHighlight: "The entire burden of inspecting the Halal, ensuring its safety, health, and freedom from defects, verifying the credibility of the other party, and executing financial transfers rests completely and directly on the seller, buyer, and bidder, without any liability on TradeX.",
      
      term1Title: "1. Account Eligibility",
      term1Desc: "The user must not be under the legal age to enter into contracts, buy, or sell. The user commits to providing accurate and updated data (name, phone number, and active email) upon registration, and bears full responsibility for all activities occurring under their account.",
      
      term2Title: "2. Sales & Auctions Regulations",
      term2Desc: "The advertiser or auction owner commits to their actual and legal ownership of the displayed item or Halal, and to providing an accurate description and real photos reflecting the actual condition. It is strictly prohibited to post misleading or fake advertisements, or manipulate prices and auctions via dummy accounts.",
      
      term3Title: "3. Trading & Financial Transactions",
      term3Desc: "The platform does not provide payment services or financial gateways to collect the price of the displayed Halal or goods, and does not charge commissions on direct sales unless officially documented and explicitly announced as optional escrow services. Therefore, payment and delivery methods are agreed upon independently between parties.",
      
      term4Title: "4. Amendments to Terms",
      term4Desc: "TradeX, as the owner of the Halal+ platform, reserves the full right to amend or update these terms at any time it deems appropriate for project development and user protection. Continued use of the website and app constitutes explicit acceptance of the updated terms.",
      
      footerCopyright: "Terms of Use Agreement — Halal+ Platform All Rights Reserved by TradeX ©",
      footerContact: "For any legal or commercial inquiries, contact us via:"
    }
  }[lang];

  return (
    <div 
      className={`min-h-screen bg-[#FBFBFE] text-[#0B2545] py-20 px-6 ${lang === "ar" ? cairo.className : inter.className}`} 
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="max-w-4xl mx-auto">
        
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

        {/* سكشن إبراز الشعار والثيم الفخم */}
        <div className="text-center mb-16 border-b border-gray-100 pb-10">
          <div className="flex flex-col items-center justify-center mb-6">
            <span className="text-4xl md:text-5xl font-black text-[#0B2545] flex items-center gap-0.5 tracking-tight">
              {t.appName}<span className="text-[#F37021] font-black text-5xl md:text-6xl leading-none relative bottom-[4px]">+</span>
            </span>
            <span className="text-xs font-bold text-gray-500 mt-2 tracking-widest uppercase bg-gray-100 px-4 py-1.5 rounded-full">
              {t.companyPlatform}<span className="text-[#F37021] font-black">X</span>
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-[#0B2545]/80 flex items-center justify-center gap-2">
            <FileText size={28} className="text-[#F37021]" /> {t.pageTitle}
          </h1>
          <div className="h-1.5 w-20 bg-[#F37021] mx-auto rounded-full mt-4" />
        </div>

        {/* صندوق إخلاء المسؤولية الحاسم (الثيم الغامق الفخم) */}
        <div className="bg-gradient-to-br from-[#0B2545] to-[#13355c] text-white rounded-[35px] p-8 md:p-10 mb-12 shadow-2xl relative overflow-hidden border-2 border-[#F37021]/30">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#F37021]/10 rounded-full blur-3xl -translate-x-10 -translate-y-10" />
          
          <div className="flex items-center gap-3 text-[#F37021] font-black text-2xl mb-6">
            <ShieldAlert size={32} />
            <h2>{t.disclaimerTitle}</h2>
          </div>
          
          <div className="space-y-4 text-gray-300 font-medium text-md leading-relaxed">
            <p>{t.disclaimerText}</p>
            <div className={`bg-white/5 border-[#F37021] p-4 rounded-xl text-white font-bold text-sm ${lang === "ar" ? "border-r-4" : "border-l-4"}`}>
              {t.disclaimerHighlight}
            </div>
          </div>
        </div>

        {/* بنود الاتفاقية بالتفصيل */}
        <div className="space-y-8 bg-white p-8 md:p-12 rounded-[40px] shadow-xl border border-gray-100">
          
          {/* البند الأول */}
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-[#FBFBFE] text-[#F37021] rounded-2xl shadow-sm border border-gray-50 shrink-0">
              <BadgeCheck size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xl text-[#0B2545]">{t.term1Title}</h3>
              <p className="text-gray-500 leading-relaxed font-semibold text-sm">{t.term1Desc}</p>
            </div>
          </div>

          {/* البند الثاني */}
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-[#FBFBFE] text-[#F37021] rounded-2xl shadow-sm border border-gray-50 shrink-0">
              <Gavel size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xl text-[#0B2545]">{t.term2Title}</h3>
              <p className="text-gray-500 leading-relaxed font-semibold text-sm">{t.term2Desc}</p>
            </div>
          </div>

          {/* البند الثالث */}
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-[#FBFBFE] text-[#F37021] rounded-2xl shadow-sm border border-gray-50 shrink-0">
              <Handshake size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xl text-[#0B2545]">{t.term3Title}</h3>
              <p className="text-gray-500 leading-relaxed font-semibold text-sm">{t.term3Desc}</p>
            </div>
          </div>

          {/* البند الرابع */}
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-[#FBFBFE] text-[#F37021] rounded-2xl shadow-sm border border-gray-50 shrink-0">
              <Scale size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-xl text-[#0B2545]">{t.term4Title}</h3>
              <p className="text-gray-500 leading-relaxed font-semibold text-sm">{t.term4Desc}</p>
            </div>
          </div>

        </div>

        {/* الفوتر مدمج بالهوية والبريد الرسمي */}
        <div className="text-center mt-12 text-gray-400 text-xs font-semibold space-y-2">
          <p>{t.footerCopyright} {new Date().getFullYear()}</p>
          <p>{t.footerContact} <a href="mailto:admin@kuwaitshows.com" className="text-[#F37021] hover:underline font-bold">admin@kuwaitshows.com</a></p>
        </div>

      </div>
    </div>
  );
}
"use client";

import Link from "next/link";
import { Cairo } from "next/font/google";
import { ShieldCheck, Scale, AlertTriangle, Eye, ArrowRight } from "lucide-react";

const cairo = Cairo({ 
  subsets: ["arabic"], 
  weight: ["400", "600", "700", "900"],
  display: 'swap',
});

export default function PrivacyPage() {
  return (
    <div className={`min-h-screen bg-[#FBFBFE] text-[#0B2545] py-20 px-6 ${cairo.className}`} dir="rtl">
      <div className="max-w-4xl mx-auto">
        
        {/* زر العودة للرئيسية */}
        <Link href="/" className="inline-flex items-center gap-2 text-[#F37021] font-bold mb-10 hover:underline transition-all">
          <ArrowRight size={18} /> العودة إلى الصفحة الرئيسية
        </Link>

        {/* الهيدر الخاص بالصفحة */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-[#F37021]/10 text-[#F37021] rounded-3xl mb-4">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">سياسة الخصوصية وإخلاء المسؤولية</h1>
          <p className="text-gray-500 font-bold">منصة حلال+ — أحد منصات شركة TradeX</p>
          <div className="h-1 w-24 bg-[#F37021] mx-auto rounded-full mt-6" />
        </div>

        {/* سكشن هام: إخلاء المسؤولية القانونية */}
        <div className="bg-amber-50 border-2 border-amber-500/30 rounded-[30px] p-8 mb-12 shadow-sm">
          <div className="flex items-center gap-3 text-amber-700 font-black text-2xl mb-4">
            <AlertTriangle size={28} />
            <h2>بند هام: إخلاء مسؤولية المنصة</h2>
          </div>
          <p className="text-amber-950 font-bold leading-relaxed text-lg">
            تطبيق ومنصة <span className="text-[#F37021]">حلال+</span> هي مساحة إلكترونية مخصصة للإعلانات وتسهيل التواصل بين البائع والمشتري والمزايدين. وبناءً عليه:
          </p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-amber-900 font-semibold text-md">
            <li>المنصة لا تملك، ولا تفحص، ولا تضمن أي حلال، مستلزمات، أو مزادات معروضة، وتقع مسؤولية المعاينة والتحقق والتحويلات المالية بالكامل على عاتق الأطراف المتعاقدة.</li>
            <li>تخلي منصة حلال+ وشركة TradeX مسؤوليتهما القانونية والمالية التامة عن أي حالة احتيال، خلاف تجاري، أو عدم مطابقة للمواصفات بين الأعضاء.</li>
          </ul>
        </div>

        {/* تفاصيل السياسة */}
        <div className="space-y-10 bg-white p-8 md:p-12 rounded-[40px] shadow-sm border border-gray-100">
          
          {/* البند الأول */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F37021] font-black text-xl">
              <Eye size={22} />
              <h3>1. البيانات التي نجمعها</h3>
            </div>
            <p className="text-gray-650 leading-relaxed font-medium">
              عند تسجيلك في منصة حلال+، نقوم بجمع المعلومات الأساسية لضمان موثوقية الحسابات وتسهيل عمليات البيع والشراء؛ وتتضمن: الاسم، رقم الهاتف الفعال، البريد الإلكتروني، وبيانات الإعلانات التي تقوم بنشرها.
            </p>
          </div>

          {/* البند الثاني */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F37021] font-black text-xl">
              <Scale size={22} />
              <h3>2. طبيعة المعاملات التجارية</h3>
            </div>
            <p className="text-gray-650 leading-relaxed font-medium">
              جميع عمليات البيع والشراء والمزايدات داخل التطبيق تتم مباشرة بين المستخدمين. المنصة لا تتدخل في تسعير المنتجات، أو طرق شحنها، أو تحصيل الأموال الخاصة بالسلع المعروضة إلا في حال تقديم خدمات وساطة معلنة بشكل رسمي ومستقل داخل التطبيق.
            </p>
          </div>

          {/* البند الثالث */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F37021] font-black text-xl">
              <ShieldCheck size={22} />
              <h3>3. حماية وأمن البيانات</h3>
            </div>
            <p className="text-gray-650 leading-relaxed font-medium">
              نلتزم في شركة TradeX بحماية بياناتك الشخصية باستخدام تقنيات تشفير متطورة، ولن نقوم ببيع أو مشاركة بياناتك مع أي أطراف خارجية لأغراض تسويقية دون موافقتك الصريحة، إلا في حال وجود طلبات قانونية رسمية من الجهات القضائية المختصة.
            </p>
          </div>

          {/* البند الرابع */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#F37021] font-black text-xl">
              <AlertTriangle size={22} />
              <h3>4. محتوى الإعلانات المحظور</h3>
            </div>
            <p className="text-gray-650 leading-relaxed font-medium">
              يُحظر تماماً نشر أي إعلانات وهمية، مسروقة، أو مخالفة للقوانين العامة والشرعية الخاصة بتداول الحلال والحيوانات. تحتفظ المنصة بالحق الكامل في حظر أي حساب أو حذف أي إعلان يثبت تلاعبه بالأسعار أو إساءته للمستخدمين دون إنذار مسبق.
            </p>
          </div>

        </div>

        {/* الفوتر الصغير داخل الصفحة */}
        <div className="text-center mt-12 text-gray-400 text-xs font-semibold">
          <p>آخر تحديث لسياسة الخصوصية: يونيو {new Date().getFullYear()}</p>
          <p className="mt-2">إذا كان لديك أي استفسار، يرجى التواصل معنا مباشرة عبر <a href="mailto:admin@kuwaitshows.com" className="text-[#F37021] hover:underline">admin@kuwaitshows.com</a></p>
        </div>

      </div>
    </div>
  );
}
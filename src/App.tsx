import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, GraduationCap, Languages, Scale, Heart, 
  Sparkles, Menu, X, ChevronDown, ChevronLeft, Play, 
  Download, Users, FileText, Video, Library, Award,
  MessageCircle, Mic, PenTool, Image, FileCheck, Brain,
  Star, Clock, Search, Phone, Mail, Book, Target, Shield, Pause
} from 'lucide-react'

interface SubSection {
  id: string
  title: string
  icon: any
  description: string
  items?: string[]
}

interface Section {
  id: string
  title: string
  icon: any
  color: string
  description: string
  subsections: SubSection[]
}

const sections: Section[] = [
  {
    id: 'azhar',
    title: 'التعليم الأزهري',
    icon: GraduationCap,
    color: 'from-emerald-600 to-teal-700',
    description: 'مناهج الأزهر الشريف للمرحلتين الإعدادية والثانوية',
    subsections: [
      {
        id: 'prep',
        title: 'المرحلة الإعدادية',
        icon: BookOpen,
        description: 'الصفوف الأول والثاني والثالث الإعدادي',
        items: ['أولى إعدادي', 'ثانية إعدادي', 'ثالثة إعدادي']
      },
      {
        id: 'secondary',
        title: 'المرحلة الثانوية',
        icon: GraduationCap,
        description: 'الصفوف الأول والثاني والثالث الثانوي',
        items: ['أولى ثانوي', 'ثانية ثانوي', 'ثالثة ثانوي']
      }
    ]
  },
  {
    id: 'quran',
    title: 'القرآن الكريم وعلومه',
    icon: Book,
    color: 'from-amber-600 to-orange-700',
    description: 'حفظ وتعلم وتدبر كتاب الله',
    subsections: [
      { id: 'hifz', title: 'الحفظ والتجويد', icon: BookOpen, description: 'حفظ وتعليم القرآن بالتجويد', items: ['حفظ وتعليم القرآن بالتجويد'] },
      { id: 'hafs', title: 'قراءة حفص عن عاصم', icon: FileText, description: 'اقرأ القرآن برواية حفص', items: ['اقرأ القرآن بقراءة حفص عن عاصم'] },
      { id: 'qiraat', title: 'القراءات العشر', icon: Star, description: 'القراءات العشر المتواترة', items: ['اقرأ القرآن بالقراءات العشر المتواترة'] },
      { id: 'tafsir', title: 'التفسير وعلوم القرآن', icon: Library, description: 'كتب التفسير وعلوم القرآن', items: ['اقرأ كتب التفسير وعلوم القرآن'] },
      { id: 'tadabbur', title: 'محاضرات التدبر', icon: Video, description: 'محاضرات في تدبر القرآن الكريم', items: ['محاضرات في تدبر القرآن الكريم'] },
      { id: 'mufassir', title: 'أكاديمية المفسر الصغير', icon: Award, description: 'برنامج متخصص للأطفال', items: ['أكاديمية المفسر الصغير'] },
      { id: 'kathir', title: 'برنامج ابن كثير', icon: Brain, description: 'تعليم التفسير وعلوم القرآن', items: ['برنامج ابن كثير لتعليم التفسير وعلوم القرآن'] }
    ]
  },
  {
    id: 'arabic',
    title: 'اللغة العربية وعلومها',
    icon: Languages,
    color: 'from-blue-600 to-indigo-700',
    description: 'النحو والصرف والبلاغة والأدب',
    subsections: [
      { id: 'nahw', title: 'النحو والصرف', icon: PenTool, description: 'شرح كتب النحو والصرف', items: ['شرح كتب النحو والصرف'] },
      { id: 'balagha', title: 'البلاغة', icon: Sparkles, description: 'علم البلاغة العربية', items: ['شرح البلاغة'] },
      { id: 'khatib', title: 'تأهيل الخطباء', icon: Mic, description: 'برنامج تأهيل الخطباء', items: ['برنامج تأهيل الخطباء'] },
      { id: 'adab', title: 'الأدب والشعر', icon: BookOpen, description: 'القراءة في كتب الأدب والشعر', items: ['القراءة في كتب الأدب والشعر'] }
    ]
  },
  {
    id: 'sharia',
    title: 'العلوم الشرعية',
    icon: Scale,
    color: 'from-purple-600 to-violet-700',
    description: 'الفقه والحديث والسيرة وأصول الفقه',
    subsections: [
      { id: 'fiqh', title: 'الفقه الشافعي', icon: Scale, description: 'شرح كتب الفقه الشافعي', items: ['شرح كتب الفقه الشافعي'] },
      { id: 'hadith', title: 'الحديث النبوي', icon: BookOpen, description: 'الأربعين النووية - رياض الصالحين - بلوغ المرام', items: ['الأربعين النووية', 'رياض الصالحين', 'بلوغ المرام'] },
      { id: 'seerah', title: 'السيرة النبوية', icon: Heart, description: 'شرح كتب السيرة', items: ['شرح كتب السيرة'] },
      { id: 'usul', title: 'أصول الفقه', icon: FileText, description: 'علم أصول الفقه', items: ['شرح أصول الفقه'] },
      { id: 'tazkiyah', title: 'التزكية والتربية', icon: Heart, description: 'كتب التزكية والتربية', items: ['شرح كتب التزكية والتربية'] }
    ]
  },
  {
    id: 'consulting',
    title: 'الاستشارات النفسية والتربوية',
    icon: Heart,
    color: 'from-rose-600 to-pink-700',
    description: 'دعم نفسي وتربوي متخصص',
    subsections: [
      { id: 'child', title: 'استشارات الأطفال والمراهقين', icon: Users, description: 'تقديم استشارات نفسية وتربوية', items: ['تقديم استشارات نفسية وتربوية للأطفال والمراهقين'] },
      { id: 'behavior', title: 'تعديل السلوك', icon: Brain, description: 'برامج تعديل سلوك', items: ['برامج تعديل سلوك للأطفال والمراهقين'] },
      { id: 'family', title: 'الاستشارات الأسرية', icon: Heart, description: 'استشارات زواجية وأسرية', items: ['تقديم استشارات زواجية وأسرية'] }
    ]
  }
]

const services = [
  { id: 1, title: "تصميم بوستات دعوية", description: "تصميم منشورات احترافية لوسائل التواصل", category: "تصميم", icon: Sparkles, price: "٥٠ ريال" },
  { id: 2, title: "تصميم أغلفة يوتيوب", description: "أغلفة مميزة لقنوات يوتيوب الدعوية", category: "تصميم", icon: Sparkles, price: "١٢٠ ريال" },
  { id: 3, title: "تصميم شهادات ودعوات", description: "شهادات تقدير ودعوات ومناسبات", category: "تصميم", icon: Star, price: "٨٠ ريال" },
  { id: 4, title: "كتابة أبحاث علمية", description: "أبحاث شرعية ولغوية وتربوية", category: "كتابة", icon: BookOpen, price: "٢٥٠ ريال" },
  { id: 5, title: "تحويل النص إلى صوت", description: "تحويل المحاضرات والكتب إلى ملفات صوتية", category: "صوتيات", icon: Mic, price: "٤٠ ريال" },
  { id: 6, title: "تصميم CV احترافي", description: "سيرة ذاتية باللغة العربية والإنجليزية", category: "مهني", icon: Users, price: "١٥٠ ريال" },
  { id: 7, title: "توليد صور بالذكاء الاصطناعي", description: "صور إسلامية عالية الجودة حسب الطلب", category: "ذكاء اصطناعي", icon: Sparkles, price: "٣٠ ريال" },
]

const arabicNotebooks = [
  { title: 'كراسة الخط العربي 1', type: 'PDF', url: 'https://drive.google.com/file/d/1qoWwrk4NeQ6GNY4KfS1cXLXupLxkPYTF/view?usp=drivesdk', size: 'PDF', downloads: 2150 },
  { title: 'كراسة الخط العربي 2', type: 'PDF', url: 'https://drive.google.com/file/d/1-o-K_VMW8GYMeabUcmGGZhi3cYThVrVw/view?usp=drivesdk', size: 'PDF', downloads: 1890 },
  { title: 'كراسة الخط العربي 3', type: 'PDF', url: 'https://drive.google.com/file/d/1uj35_tceS-W7oBgGP-KRRti1Js6bD1ia/view?usp=drivesdk', size: 'PDF', downloads: 1720 },
]

const firstSecondaryExams = [
  { title: "الكليات الخمسة", url: "https://zadalmrfh-create.github.io/The-five-colleges/", date: 'تفاعلي', questions: 20 },
  { title: "الكل والكلية", url: "https://zadalmrfh-create.github.io/Everything-and-the-college/", date: 'تفاعلي', questions: 15 },
  { title: "المعرفات", url: "https://zadalmrfh-create.github.io/Identifiers/", date: 'تفاعلي', questions: 18 },
  { title: "محافظات التوحيد أدبي", url: "https://zadalmrfh-create.github.io/Provinces-of-Literary-Unity/", date: 'تفاعلي', questions: 25 },
]

const firstSecondaryBooks = [
  { title: "المرشد – بلاغة", url: "https://drive.google.com/file/d/1pXucpoq2AFaGeQ7J97yqZEvecXh0GFrd/view?usp=drivesdk", type: 'PDF', size: 'PDF', downloads: 3420 },
  { title: "المرشد – حديث", url: "https://drive.google.com/file/d/1-TrFsxzne3L8Nhx6Ce9vNebqtUpa510B/view?usp=drivesdk", type: 'PDF', size: 'PDF', downloads: 2980 },
  { title: "ملخص بلاغة", url: "https://drive.google.com/file/d/1BvmOxdHLK3X8OjDlZyso-qTiaPuurYDm/view?usp=drivesdk", type: 'PDF', size: 'PDF', downloads: 2650 },
]

export default function App() {
  const [selectedSection, setSelectedSection] = useState<Section | null>(null)
  const [selectedSubsection, setSelectedSubsection] = useState<SubSection | null>(null)
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null)
  const [selectedTab, setSelectedTab] = useState<'library' | 'exams' | 'videos' | 'teachers'>('library')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeServiceTab, setActiveServiceTab] = useState('all')
  const [selectedService, setSelectedService] = useState<any | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [aiPrompt, setAiPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMsg, setToastMsg] = useState('')

  const [showAbout, setShowAbout] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)
  const [showTerms, setShowTerms] = useState(false)

  useEffect(() => {
    document.documentElement.dir = 'rtl'
    document.documentElement.lang = 'ar'
  }, [])

  const triggerToast = (msg: string) => {
    setToastMsg(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const handleSectionClick = (section: Section) => {
    setSelectedSection(section)
    setSelectedSubsection(null)
    setSelectedGrade(null)
    setMobileMenu(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    if (selectedGrade) setSelectedGrade(null)
    else if (selectedSubsection) setSelectedSubsection(null)
    else if (selectedSection) setSelectedSection(null)
  }

  const filteredServices = activeServiceTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeServiceTab)

  return (
    <div className="min-h-screen bg-[#0a120f] text-[#f4f1e9] font-sans overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      {/* Background Pattern Overlay */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4z' fill='%23ffffff'/%3E%3C/svg%3E")`
      }} />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a120f]/95 backdrop-blur-lg border-b border-emerald-900/60">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setSelectedSection(null); setSelectedSubsection(null); setSelectedGrade(null); setShowAbout(false); setShowPrivacy(false); setShowTerms(false); }}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center border border-amber-400/30 shadow-xl">
              <Book className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-300" style={{ fontFamily: 'Amiri, serif' }}>زاد المعرفة</div>
              <div className="text-[10px] text-emerald-400 -mt-1 tracking-wider">منصة تعليمية متكاملة</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => { setSelectedSection(null); setSelectedSubsection(null); setSelectedGrade(null); }} className="hover:text-amber-300 transition-colors">الرئيسية</button>
            <button onClick={() => { document.getElementById('platform-sections')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-amber-300 transition-colors">الأقسام</button>
            <button onClick={() => { document.getElementById('micro-services')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-amber-300 transition-colors">الخدمات</button>
            <button onClick={() => { document.getElementById('ai-lab')?.scrollIntoView({ behavior: 'smooth' }) }} className="hover:text-amber-300 transition-colors">أدوات AI</button>
            <button onClick={() => { setShowAbout(true); window.scrollTo(0,0); }} className="hover:text-amber-300 transition-colors">من نحن</button>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-900 text-slate-200">
              {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Slider */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden fixed top-[73px] left-0 right-0 bg-[#0a120f] border-b border-emerald-900 z-40 px-6 py-6 flex flex-col gap-4 shadow-2xl">
            {sections.map((section) => (
              <button key={section.id} onClick={() => handleSectionClick(section)} className="text-right py-2 text-sm border-b border-emerald-950 hover:text-amber-300 transition-all">{section.title}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 relative z-10">
        <AnimatePresence mode="wait">
          {showPrivacy ? (
            <motion.div key="privacy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-4xl mx-auto bg-[#11241f] rounded-3xl border border-emerald-900 p-8 md:p-12">
              <button onClick={() => setShowPrivacy(false)} className="inline-flex items-center gap-2 text-sm text-amber-300 mb-6 font-semibold"><ChevronLeft className="w-4 h-4 rotate-180" /> العودة للرئيسية</button>
              <h1 className="text-3xl font-bold mb-6 text-white" style={{ fontFamily: 'Amiri, serif' }}>سياسة الخصوصية</h1>
              <p className="text-emerald-200/80 leading-relaxed">نحن في زاد المعرفة نلتزم بحماية بياناتك الشخصية والتعليمية بشكل كامل ولا نقوم بمشاركتها مع أي جهات خارجية.</p>
            </motion.div>
          ) : showTerms ? (
            <motion.div key="terms" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-4xl mx-auto bg-[#11241f] rounded-3xl border border-emerald-900 p-8 md:p-12">
              <button onClick={() => setShowTerms(false)} className="inline-flex items-center gap-2 text-sm text-amber-300 mb-6 font-semibold"><ChevronLeft className="w-4 h-4 rotate-180" /> العودة للرئيسية</button>
              <h1 className="text-3xl font-bold mb-6 text-white" style={{ fontFamily: 'Amiri, serif' }}>الشروط والأحكام</h1>
              <p className="text-emerald-200/80 leading-relaxed">جميع المواد المتاحة على المنصة مخصصة للاستخدام الشخصي والتعليمي غير التجاري ويمنع نسخ المحتوى أو إعادة بيعه.</p>
            </motion.div>
          ) : showAbout ? (
            <motion.div key="about" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-4xl mx-auto">
              <button onClick={() => setShowAbout(false)} className="inline-flex items-center gap-2 text-sm text-amber-300 mb-6 font-semibold"><ChevronLeft className="w-4 h-4 rotate-180" /> العودة للرئيسية</button>
              <div className="bg-[#11241f] rounded-3xl border border-emerald-900 p-8 md:p-12 text-center">
                <h1 className="text-4xl font-bold mb-4 text-white" style={{ fontFamily: 'Amiri, serif' }}>منصة زاد المعرفة</h1>
                <p className="text-xl text-emerald-400 mb-8">نسعى لتقديم تجربة علمية شاملة ومبسطة تجمع بين العلوم الشرعية الأصيلة وحداثة التعليم الإلكتروني.</p>
              </div>
            </motion.div>
          ) : !selectedSection ? (
            /* Core Premium Dashboard View */
            <motion.div key="home-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-24">
              {/* High-End Hero Header Layout */}
              <div className="relative rounded-[2.5rem] bg-[#11241f] border border-emerald-900/60 p-8 md:p-16 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(10,18,15,0.95))] z-0" />
                <div className="relative z-10 max-w-3xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-950/80 border border-emerald-800 rounded-full text-xs font-semibold text-amber-300">
                    <Sparkles className="w-3.5 h-3.5" /> منصة تعليمية أزهرية شاملة
                  </div>
                  <h1 className="text-5xl md:text-6xl font-black text-white leading-tight" style={{ fontFamily: 'Amiri, serif' }}>
                    تعلم علوم الدين <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">والدنيا معاً</span>
                  </h1>
                  <p className="text-lg text-emerald-100/80 leading-relaxed max-w-xl font-light">
                    منصتك المتكاملة التي تجمع بين المناهج التعليمية الأزهرية، تحفيظ وتدبر القرآن الكريم، علوم اللغة العربية والخدمات الإبداعية المتطورة.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button onClick={() => document.getElementById('platform-sections')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 text-[#0a120f] font-bold rounded-2xl shadow-xl transition-all">تصفح الأقسام الدراسية</button>
                    <button onClick={() => document.getElementById('micro-services')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3.5 bg-white/5 border border-white/10 text-white font-medium rounded-2xl hover:bg-white/10 transition-all">عرض الخدمات المصغرة</button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-8 border-t border-white/5 relative z-10 text-center sm:text-right">
                  {[
                    { v: '5', l: 'أقسام أساسية' },
                    { v: '500+', l: 'ملف تعليمي ومرجع' },
                    { v: '1200+', l: 'بنك أسئلة وامتحانات' },
                    { v: '98%', l: 'نسبة رضا الطلاب' }
                  ].map((s, i) => (
                    <div key={i}>
                      <div className="text-3xl font-black text-amber-300" style={{ fontFamily: 'Amiri, serif' }}>{s.v}</div>
                      <div className="text-xs text-emerald-400/70 mt-0.5">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section Grid Container Layout */}
              <div id="platform-sections" className="space-y-8">
                <div>
                  <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Amiri, serif' }}>أقسام المنصة الرئيسية</h2>
                  <p className="text-sm text-emerald-400/80 mt-1">بوابة ذكية ومباشرة للوصول للمواد والكتب والملخصات المعتمدة</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sections.map((section) => {
                    const Icon = section.icon
                    return (
                      <motion.div key={section.id} whileHover={{ y: -6 }} onClick={() => handleSectionClick(section)} className="group bg-[#11241f] border border-emerald-900/60 hover:border-amber-400/30 rounded-3xl p-8 cursor-pointer relative overflow-hidden shadow-xl transition-all duration-300">
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${section.color} opacity-[0.04] blur-2xl group-hover:opacity-[0.1] transition-opacity`} />
                        <div className="flex justify-between items-start mb-6">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${section.color} flex items-center justify-center shadow-lg text-white group-hover:scale-105 transition-transform duration-300`}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="w-8 h-8 rounded-full bg-emerald-950 flex items-center justify-center text-emerald-400 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                            <ChevronLeft className="w-4 h-4" />
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold text-amber-100 group-hover:text-amber-300 transition-colors" style={{ fontFamily: 'Amiri, serif' }}>{section.title}</h3>
                        <p className="text-sm text-emerald-400/70 leading-relaxed mt-2 line-clamp-2">{section.description}</p>
                        <div className="mt-6 pt-4 border-t border-emerald-950 flex items-center gap-2 text-xs text-emerald-400">
                          <span className="bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-900/40">{section.subsections.length} مسارات فرعية</span>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Audio Station Player Engine */}
              <div className="bg-[#11241f] rounded-[2rem] border border-emerald-900 p-8 md:p-12 grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-amber-400 font-bold tracking-wider"><Mic className="w-4 h-4" /> تلاوات ودروس استماع مضافة حديثاً</div>
                  <h3 className="text-3xl font-black text-white" style={{ fontFamily: 'Amiri, serif' }}>مستمع التجويد والقرآن الكـريم</h3>
                  <p className="text-sm text-emerald-400/80 leading-relaxed max-w-md">استمع مباشرة إلى عينات الدروس ومحاضرات التدبر المتاحة لدعم خطة حفظك الفردية برواية حفص عن عاصم.</p>
                </div>
                <div className="md:col-span-5 bg-[#0a120f] border border-emerald-900 rounded-2xl p-6 text-center shadow-inner">
                  <div className="w-24 h-24 rounded-full border-4 border-emerald-500/20 flex items-center justify-center mx-auto mb-4 relative">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-black font-bold ${isPlaying ? 'animate-spin' : ''}`}>
                      <Book className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="text-sm font-bold text-amber-100">﴿ وَالْقُرْآنِ الْحَكِيمِ ﴾</div>
                  <button onClick={() => { setIsPlaying(!isPlaying); triggerToast(isPlaying ? "تم إيقاف الصوت" : "جاري تشغيل عينة الاستماع التفاعلية..."); }} className="mt-4 w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-semibold rounded-xl text-xs tracking-wider transition-colors flex items-center justify-center gap-2">
                    {isPlaying ? "إيقاف التشغيل مؤقتاً" : "بدء عينة الصوت الآن"} {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Microservices Dynamic Pipeline */}
              <div id="micro-services" className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                  <div>
                    <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Amiri, serif' }}>مركز الخدمات المصغرة</h2>
                    <p className="text-sm text-emerald-400/80 mt-1">تنسيق وتصميم وتجهيز كامل لملفات المذاكرة والأبحاث والبوستات الدعوية</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['all', 'تصميم', 'كتابة', 'صوتيات', 'ذكاء اصطناعي'].map(tab => (
                      <button key={tab} onClick={() => setActiveServiceTab(tab)} className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all ${activeServiceTab === tab ? 'bg-emerald-600 text-white border-transparent shadow-lg' : 'bg-[#11241f] border-emerald-900 text-emerald-400/80 hover:text-white'}`}>{tab === 'all' ? 'الكل' : tab}</button>
                     ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredServices.map(s => {
                    const SIcon = s.icon
                    return (
                      <div key={s.id} onClick={() => setSelectedService(s)} className="group bg-[#11241f] border border-transparent hover:border-emerald-800/80 p-6 rounded-2xl flex flex-col justify-between cursor-pointer shadow-md hover:shadow-xl transition-all duration-300">
                        <div>
                          <SIcon className="w-5 h-5 text-emerald-400 mb-4 group-hover:scale-105 transition-transform" />
                          <h4 className="font-bold text-md text-white tracking-tight">{s.title}</h4>
                          <p className="text-xs text-emerald-400/60 mt-2 line-clamp-2 leading-relaxed">{s.description}</p>
                        </div>
                        <div className="flex items-end justify-between mt-6 pt-4 border-t border-emerald-950">
                          <div>
                            <div className="text-[9px] text-emerald-500 font-mono">تكلفة تبدأ من</div>
                            <div className="text-md font-bold text-amber-300">{s.price}</div>
                          </div>
                          <span className="text-[11px] px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-400 font-medium group-hover:bg-emerald-700 group-hover:text-white transition-colors">طلب الخدمة</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* AI Studio Workspace */}
              <div id="ai-lab" className="bg-[#11241f] border border-emerald-900/60 rounded-[2rem] p-8 md:p-12 grid md:grid-cols-12 gap-8">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950 text-violet-400 border border-violet-900 text-xs font-semibold"><Sparkles className="w-3.5 h-3.5" /> AI Processing Core</div>
                  <h3 className="text-3xl font-black text-white" style={{ fontFamily: 'Amiri, serif' }}>مولد الصور والوسائط الإسلامية</h3>
                  <p className="text-sm text-emerald-400/80 max-w-md">أداة تفاعلية تجريبية لتوليد وتصميم الأفكار الإبداعية بناءً على الوصف النصي المباشر.</p>
                  <div className="flex gap-2 pt-2">
                    <input type="text" value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} placeholder="وصف الصورة (مثال: مصحف وضوء الشمس)..." className="flex-1 text-sm bg-[#0a120f] border border-emerald-900 rounded-xl px-4 py-3 placeholder:text-emerald-800 outline-none focus:border-emerald-700" />
                    <button onClick={() => { if(!aiPrompt) return; setIsGenerating(true); setTimeout(() => { setIsGenerating(false); triggerToast("تمت محاكاة التوليد بنجاح لبيئة العرض والتجربة!"); }, 1500); }} disabled={isGenerating} className="px-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold rounded-xl transition-all disabled:opacity-50">{isGenerating ? "جاري المعالجة..." : "توليد الفكرة"}</button>
                  </div>
                </div>
                <div className="md:col-span-5 bg-[#0a120f] border border-emerald-950 rounded-2xl p-6 flex items-center justify-center text-center text-xs text-emerald-700/60 min-h-[160px]">
                  شاشة معاينة الصور والتصاميم التفاعلية الجاهزة للـ AI
                </div>
              </div>
            </motion.div>
          ) : !selectedSubsection ? (
            /* Grade Selection Layout (Inside selected section) */
            <motion.div key="section-view" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
              <button onClick={handleBack} className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 mb-6 uppercase tracking-wider"><ChevronLeft className="w-4 h-4 rotate-180" /> العودة للرئيسية</button>
              <div className="mb-8">
                <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'Amiri, serif' }}>{selectedSection.title}</h1>
                <p className="text-sm text-emerald-400 mt-1 max-w-2xl">{selectedSection.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedSection.subsections.map((sub) => {
                  const SubIcon = sub.icon
                  return (
                    <div key={sub.id} onClick={() => setSelectedSubsection(sub)} className="group bg-[#11241f] border border-emerald-950 p-6 rounded-2xl hover:border-emerald-800 transition-all cursor-pointer flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-900/50 flex items-center justify-center text-emerald-400 mb-4"><SubIcon className="w-5 h-5" /></div>
                        <h3 className="font-bold text-md text-white group-hover:text-amber-300 transition-colors">{sub.title}</h3>
                        <p className="text-xs text-emerald-400/70 mt-1 line-clamp-2 leading-relaxed">{sub.description}</p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-emerald-950/60 flex items-center justify-between text-xs text-emerald-500">
                        <span>تصفح المحتويات</span>
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      </div>
                  </div>
                  )
                })}
              </div>

              {selectedSection.id === 'azhar' && (
                <div className="mt-12 bg-[#11241f] border border-emerald-950 rounded-2xl p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'Amiri, serif' }}>اختر الصف والمرحلة المستهدفة:</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {selectedSection.subsections.map(stage => (
                      <div key={stage.id} className="bg-[#0a120f] border border-emerald-950 rounded-xl p-4 space-y-3">
                        <div className="text-xs font-bold text-emerald-400 border-b border-emerald-950 pb-2">{stage.title}</div>
                        <div className="grid grid-cols-1 gap-1.5">
                          {stage.items?.map(grade => (
                            <button key={grade} onClick={() => { setSelectedSubsection(stage); setSelectedGrade(grade); }} className="w-full text-right px-3 py-2 bg-[#11241f] border border-transparent hover:border-emerald-800 rounded-lg text-xs font-medium text-emerald-100 flex items-center justify-between group transition-all">
                              <span>{grade}</span>
                              <ChevronLeft className="w-3.5 h-3.5 text-emerald-600 group-hover:-translate-x-0.5 transition-transform" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            /* Data Tab Panel Layout (Retained from Site 1 functionality) */
            <motion.div key="grade-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <button onClick={handleBack} className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 mb-6 uppercase tracking-wider"><ChevronLeft className="w-4 h-4 rotate-180" /> العودة للخلف</button>
              
              <div className="bg-[#11241f] rounded-3xl border border-emerald-950 overflow-hidden mb-6">
                <div className="p-6 md:p-8 border-b border-emerald-950 bg-emerald-950/40">
                  <div className="text-xs font-bold text-emerald-400 mb-1">{selectedSubsection.title}</div>
                  <h1 className="text-2xl font-bold text-white">{selectedGrade || selectedSubsection.title}</h1>
                </div>

                <div className="p-2 border-b border-emerald-950/80 flex gap-1 overflow-x-auto">
                  {[
                    { id: 'library', label: 'المكتبة والكتب', icon: Library },
                    { id: 'exams', label: 'الامتحانات التفاعلية', icon: FileText },
                    { id: 'videos', label: 'الفيديوهات والشروحات', icon: Video },
                  ].map(tab => (
                    <button key={tab.id} onClick={() => setSelectedTab(tab.id as any)} className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${selectedTab === tab.id ? 'bg-emerald-600 text-white shadow-md' : 'text-emerald-400/80 hover:bg-[#162e28]'}`}>
                      <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-6 md:p-8">
                  {selectedTab === 'library' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {(selectedGrade === 'أولى ثانوي' ? [...firstSecondaryBooks, ...arabicNotebooks] : arabicNotebooks).map((item, i) => (
                        <div key={i} className="bg-[#0a120f] p-5 rounded-xl border border-emerald-950 hover:border-emerald-900 transition-all flex justify-between items-center">
                          <div>
                            <h4 className="font-bold text-sm text-white">{item.title}</h4>
                            <span className="text-[10px] text-emerald-500 font-mono block mt-1">{item.size || 'PDF'}</span>
                          </div>
                          <a href={(item as any).url || '#'} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-emerald-950 border border-emerald-900 rounded-lg text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"><Download className="w-4 h-4" /></a>
                        </div>
                      ))}
                    </div>
                  )}

                  {selectedTab === 'exams' && (
                    <div className="space-y-3">
                      {(selectedGrade === 'أولى ثانوي' ? firstSecondaryExams : []).length === 0 ? (
                        <div className="text-center py-12 text-xs text-emerald-600/70">قريباً.. جاري إدراج الاختبارات التفاعلية لهذا الصف</div>
                      ) : (
                        (selectedGrade === 'أولى ثانوي' ? firstSecondaryExams : []).map((exam, i) => (
                          <div key={i} className="bg-[#0a120f] p-4 rounded-xl border border-emerald-950 flex justify-between items-center">
                            <div>
                              <h4 className="font-bold text-sm text-white">{exam.title}</h4>
                              <span className="text-[10px] text-amber-400 mt-1 block">{exam.questions} سؤال • تقييم فوري</span>
                            </div>
                            <a href={exam.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors">بدء الامتحان</a>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {selectedTab === 'videos' && (
                    <div className="text-center py-12 text-xs text-emerald-600/70">يتم تحديث الشروحات والروابط المرئية بشكل دوري وقريباً تتاح بالكامل هنا.</div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Layout */}
      <footer className="border-t border-emerald-950 bg-black/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-emerald-400/60">
          <div className="space-y-3">
            <h3 className="font-bold text-white text-md" style={{ fontFamily: 'Amiri, serif' }}>منصة زاد المعرفة</h3>
            <p className="text-xs leading-relaxed">منصة تعليمية متكاملة تهدف لخدمة وتوفير بيئة دراسية تفاعلية مبسطة لطلاب الأزهر الشريف والعلوم الشرعية والعربية.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm">روابط ومستندات</h4>
            <div className="flex flex-col gap-1 text-xs">
              <button onClick={() => { setShowPrivacy(true); window.scrollTo(0,0); }} className="text-right hover:text-white">سياسة الخصوصية</button>
              <button onClick={() => { setShowTerms(true); window.scrollTo(0,0); }} className="text-right hover:text-white">الشروط والأحكام</button>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm">قنوات الاتصال المباشر</h4>
            <p className="text-xs font-mono">zadalmrfh@gmail.com</p>
          </div>
        </div>
        <div className="text-center py-4 text-[10px] border-t border-emerald-950/60 text-emerald-700/60">© 2026 زاد المعرفة. جميع الحقوق محفوظة للمنصة.</div>
      </footer>

      {/* Microservice Dynamic Form Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedService(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="bg-[#11241f] border border-emerald-800 w-full max-w-md rounded-2xl p-6 md:p-8 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-start border-b border-emerald-950 pb-4 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400">طلب الخدمة فوراً</span>
                  <h3 className="text-xl font-bold text-white mt-0.5">{selectedService.title}</h3>
                </div>
                <button onClick={() => setSelectedService(null)} className="text-emerald-500 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <p className="text-xs text-emerald-300/80 leading-relaxed bg-[#0a120f] p-3 rounded-lg border border-emerald-950 mb-6">{selectedService.description}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] text-emerald-400 mb-1.5">الاسم أو كود الطالب</label>
                  <input type="text" placeholder="اكتب اسمك الثلاثي" className="w-full bg-[#0a120f] text-xs border border-emerald-950 rounded-lg p-3 text-white outline-none focus:border-emerald-800" />
                </div>
                <div>
                  <label className="block text-[11px] text-emerald-400 mb-1.5">وسيلة التواصل (واتساب/تليجرام)</label>
                  <input type="text" placeholder="مثال: +2015..." className="w-full bg-[#0a120f] text-xs border border-emerald-950 rounded-lg p-3 text-white outline-none focus:border-emerald-800" />
                </div>
              </div>
              <button onClick={() => { setSelectedService(null); triggerToast("تم إرسال طلب الخدمة بنجاح، سيتم التواصل معك قريباً!"); }} className="w-full mt-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-xs font-bold rounded-xl transition-all hover:brightness-110">تأكيد وإرسال الطلب ({selectedService.price})</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* System Toast Alerts Pipeline */}
      <AnimatePresence>
        {showToast && (
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-6 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 bg-emerald-800 border border-emerald-400 text-white text-xs px-6 py-3 rounded-xl shadow-2xl z-[200] flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-300 rounded-full animate-ping" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
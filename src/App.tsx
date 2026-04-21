/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { SUBJECTS } from './data/subjects';
import { SubjectCard } from './components/SubjectCard';
import { FormulaList } from './components/FormulaList';
import { Quiz } from './components/Quiz';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { MathTools } from './components/MathTools';
import { AboutOwner } from './components/AboutOwner';
import { AdminDash } from './components/AdminDash';
import { Login } from './components/Login';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, GraduationCap, Github, Home, Info, Search, Library, Bookmark, LayoutGrid, FlaskConical, User, LogIn, ShieldAlert, Settings, LogOut } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useTheme } from './context/ThemeContext';
import { useLanguage } from './context/LanguageContext';
import { NeuronChat } from './components/NeuronChat';
import { Moon, Sun, Languages } from 'lucide-react';

function Navbar() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const { isDark, setIsDark } = useTheme();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        // Listen to user data for real-time XP updates
        const unsubscribe = onSnapshot(doc(db, 'users', u.uid), (snapshot) => {
           if (snapshot.exists()) {
             setUserData(snapshot.data());
           }
        });
        return () => unsubscribe();
      } else {
        setUserData(null);
      }
    });
  }, []);

  const xp = userData?.xp || 0;
  const level = Math.floor(xp / 1000) + 1;
  const xpInLevel = xp % 1000;
  const progress = (xpInLevel / 1000) * 100;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:rotate-12 transition-transform shadow-lg">
            <GraduationCap size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight uppercase italic">Teenage Helper</span>
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest text-[10px]">{t('nav.home')}</Link>
          <Link to="/tools" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest text-[10px]">{t('nav.lab')}</Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest text-[10px]">{t('nav.about')}</Link>
          {userData?.role === 'admin' && (
            <Link to="/admin" className="text-sm font-bold text-primary hover:opacity-80 transition-colors uppercase tracking-widest text-[10px]">{t('nav.admin')}</Link>
          )}
        </div>
        <div className="flex items-center gap-4">
           {/* Language & Theme Toggles */}
           <div className="flex items-center gap-2 mr-2 border-r border-border/50 pr-4">
              <Button 
                variant="ghost" 
                size="icon-sm" 
                onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}
                className="rounded-full w-8 h-8"
                title={lang === 'uk' ? 'Switch to English' : 'Переключитись на українську'}
              >
                <Languages size={14} />
                <span className="sr-only">Toggle Language</span>
              </Button>
              <Button 
                variant="ghost" 
                size="icon-sm" 
                onClick={() => setIsDark(!isDark)}
                className="rounded-full w-8 h-8"
              >
                {isDark ? <Sun size={14} /> : <Moon size={14} />}
                <span className="sr-only">Toggle Theme</span>
              </Button>
           </div>

           {user ? (
             <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                   <div className="flex items-center justify-end gap-2 mb-1">
                      <div className="flex flex-col items-end">
                         <div className="flex items-center gap-1.5">
                            <span className="bg-yellow-500 text-[8px] text-white px-2 py-0.5 rounded-full font-black uppercase tracking-widest animate-pulse">LVL {level}</span>
                            <p className="text-[8px] uppercase tracking-widest opacity-50 font-bold">{lang === 'uk' ? 'Учень' : 'Student'}</p>
                         </div>
                         <div className="w-16 h-1 bg-muted rounded-full overflow-hidden mt-1 border border-border/20">
                            <div className="h-full bg-yellow-500 transition-all duration-500" style={{ width: `${progress}%` }} />
                         </div>
                      </div>
                   </div>
                   <p className="text-[10px] font-black italic uppercase tracking-tighter">{user.displayName}</p>
                </div>
                <button onClick={() => auth.signOut()} className="bg-card w-10 h-10 rounded-full border border-border/50 flex items-center justify-center hover:bg-accent transition-colors">
                   <LogOut size={16} className="text-muted-foreground" />
                </button>
             </div>
           ) : (
             <Link to="/login" className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), "rounded-full")}>
                <LogIn size={16} className="mr-2" />
                <span className="text-[10px] uppercase font-bold tracking-widest">{t('nav.login')}</span>
             </Link>
           )}
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  const { lang, t } = useLanguage();
  return (
    <footer className="w-full border-t border-border/50 bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary text-primary-foreground p-1 rounded-md">
                <GraduationCap size={18} />
              </div>
              <span className="font-bold text-lg uppercase tracking-tighter italic">Teenage Helper</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm uppercase tracking-widest opacity-60">
              {t('footer.desc')}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-6 text-primary">{t('footer.disciplines')}</h4>
            <ul className="space-y-3 text-[10px] uppercase tracking-widest font-medium">
              {SUBJECTS.slice(0, 5).map(s => (
                <li key={s.id}><Link to={`/subject/${s.id}`} className="hover:text-primary transition-colors opacity-70 hover:opacity-100">{lang === 'en' && s.nameEn ? s.nameEn : s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-[0.2em] mb-6 text-primary">{t('footer.platform')}</h4>
            <ul className="space-y-3 text-[10px] uppercase tracking-widest font-medium">
              <li><Link to="/about" className="hover:text-primary transition-colors opacity-70 hover:opacity-100">{t('nav.about')}</Link></li>
              <li><Link to="/tools" className="hover:text-primary transition-colors opacity-70 hover:opacity-100">{t('nav.lab')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-4">
          <p className="text-[8px] text-muted-foreground uppercase tracking-[0.3em] opacity-40">{t('footer.copyright')}</p>
          <div className="flex gap-6 opacity-40">
             <Github size={14} />
             <div className="w-14 h-[1px] bg-muted-foreground/30 self-center" />
             <span className="text-[8px] uppercase tracking-widest">legdanilo290@gmail.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  const [search, setSearch] = useState('');
  const { theme } = useTheme();
  const { lang, t } = useLanguage();

  const filtered = SUBJECTS.filter(s => {
    const name = lang === 'en' && s.nameEn ? s.nameEn : s.name;
    return name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="flex-1 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 border-r border-border/50 p-6 flex flex-col gap-8 bg-card/20 overflow-y-auto">
        <div>
          <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-4">{lang === 'uk' ? 'Академічні рівні' : 'Academic Levels'}</h4>
          <div className="grid gap-2">
            {[11, 10, 9].map(grade => (
              <button key={grade} className={cn(
                "flex flex-col items-start p-4 rounded-xl border-2 transition-all text-left",
                grade === 11 ? "border-primary bg-primary/10 shadow-lg" : "border-border/50 hover:border-primary/50"
              )}>
                <span className="text-sm font-bold">{grade} {lang === 'uk' ? 'Клас' : 'Grade'}</span>
                <span className="text-[10px] opacity-60 uppercase tracking-tighter">
                  {grade === 11 ? (lang === 'uk' ? 'Підготовка до ЗНО' : 'Exam Prep') : (lang === 'uk' ? 'Стара програма' : 'Old Program')}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-border/50">
           <h4 className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground mb-4">{t('theme.switch')}</h4>
           <ThemeSwitcher />
        </div>

        <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10 italic text-[10px] text-muted-foreground">
          {lang === 'uk' ? '"Освіта — це паспорт у майбутнє."' : '"Education is the passport to the future."'}
          <br/>— {lang === 'uk' ? 'Малкольм Ікс' : 'Malcolm X'}
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <section className="p-8 border-b border-border/50 flex flex-col lg:flex-row gap-12 justify-between items-center bg-gradient-to-r from-card/30 to-background">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <h3 className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-4 bg-primary/10 w-fit px-3 py-1 rounded-full">{t('hero.title')}</h3>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 italic leading-none">
              {lang === 'uk' ? 'Твій шлях до' : 'Your path to'} <br/>
              <span className="text-primary italic">{lang === 'uk' ? 'істинного знання' : 'true knowledge'}</span>
            </h1>
            <div className="relative group w-full max-w-sm mb-8 mt-12">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={16} />
              <Input 
                placeholder={t('home.search')} 
                className="pl-12 h-14 rounded-2xl bg-card/50 border-border/50 focus:border-primary transition-all uppercase tracking-widest text-[10px] font-bold"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-4">
               <Button className="rounded-full px-8 h-12 uppercase tracking-widest font-bold text-[10px]">{t('hero.cta')}</Button>
               <Button variant="outline" className="rounded-full px-8 h-12 uppercase tracking-widest font-bold text-[10px]">{t('hero.all')}</Button>
            </div>
          </motion.div>

          <div className="w-full lg:w-[400px] aspect-video rounded-3xl bg-card border border-border/50 shadow-2xl p-6 flex flex-col items-center justify-center relative group overflow-hidden">
             <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
             <div className="text-2xl font-mono text-primary mb-4">E = mc²</div>
             <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] max-w-[200px] text-center leading-relaxed font-bold opacity-60">
                {lang === 'uk' ? 'Енергія твого успіху' : 'Energy of your success'}
             </p>
          </div>
        </section>

        <section className="p-8">
           <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="h-[2px] w-12 bg-primary/30" />
                <h2 className="text-sm font-bold uppercase tracking-[0.2em]">{t('home.subjects')}</h2>
              </div>
              <div className="flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                 <span className="text-[8px] uppercase tracking-widest opacity-50">{lang === 'uk' ? 'Синхронізація з Вікіпедією' : 'Sync with Wikipedia'}</span>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((s, idx) => (
                 <SubjectCard key={s.id} subject={s} index={idx} />
              ))}
           </div>
        </section>
      </main>
    </div>
  );
}

function SubjectPage() {
  const { id } = useParams();
  const subject = SUBJECTS.find(s => s.id === id);
  const { lang, t } = useLanguage();

  if (!subject) return (
    <div className="flex items-center justify-center h-[60vh]">
      <h2 className="text-2xl font-bold uppercase tracking-widest">{lang === 'uk' ? 'Предмет не знайдено' : 'Subject not found'}</h2>
    </div>
  );

  const name = lang === 'en' && subject.nameEn ? subject.nameEn : subject.name;
  const description = lang === 'en' && subject.descriptionEn ? subject.descriptionEn : subject.description;

  return (
    <div className="flex-1 bg-background pb-20 overflow-y-auto">
      <div className="bg-primary/10 border-b border-border/50 py-16 mb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-3 translate-y-12" />
        <div className="container relative mx-auto px-4 text-center sm:text-left">
          <Link to="/" className="inline-flex items-center text-primary hover:underline mb-6 transition-colors font-bold uppercase tracking-widest text-xs">
            <Home className="mr-2 h-4 w-4" /> {lang === 'uk' ? 'На головну' : 'Back Home'}
          </Link>
          <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter italic italic">{name}</h1>
          <p className="text-muted-foreground max-w-xl text-lg font-bold uppercase tracking-widest text-[10px] opacity-70 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <Tabs defaultValue="formulas" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-16 h-12 bg-card border border-border p-1 rounded-2xl shadow-xl">
            <TabsTrigger value="formulas" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase tracking-widest text-[10px] h-full shadow-sm">
               {lang === 'uk' ? 'Формули' : 'Formulas'}
            </TabsTrigger>
            <TabsTrigger value="quiz" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold uppercase tracking-widest text-[10px] h-full shadow-sm">
               {lang === 'uk' ? 'Тестування' : 'Testing'}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="formulas" className="mt-0">
            <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <h3 className="text-2xl font-black uppercase tracking-tight italic">{t('formula.collection')}</h3>
              <a 
                href={subject.wikipediaUrl} 
                target="_blank" 
                rel="noreferrer"
                className={cn(buttonVariants({ variant: 'outline' }), "rounded-2xl px-8 h-12 uppercase tracking-widest font-bold text-[10px] shadow-sm")}
              >
                {lang === 'uk' ? 'Вивчити в базі' : 'Study in database'}
              </a>
            </div>
            <FormulaList formulas={subject.formulas} />
          </TabsContent>
          
          <TabsContent value="quiz" className="mt-0">
            <div className="mb-12 text-center max-w-xl mx-auto">
              <h3 className="text-3xl font-black uppercase tracking-tight mb-4 italic">{lang === 'uk' ? 'Перевір свої знання' : 'Check Your Knowledge'}</h3>
              <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold opacity-60 leading-relaxed italic">
                 {lang === 'uk' 
                   ? 'Дайте відповіді на запитання тесту, щоб дізнатися наскільки добре ви засвоїли матеріал.' 
                   : 'Answer the quiz questions to find out how well you have learned the material.'}
              </p>
            </div>
            <Quiz questions={subject.quiz} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-background font-sans selection:bg-primary selection:text-primary-foreground">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/subject/:id" element={<SubjectPage />} />
          <Route path="/tools" element={<MathTools />} />
          <Route path="/about" element={<AboutOwner />} />
          <Route path="/admin" element={<AdminDash />} />
          <Route path="/login" element={<Login />} />
        </Routes>
        <Footer />
        <NeuronChat />
      </div>
    </Router>
  );
}

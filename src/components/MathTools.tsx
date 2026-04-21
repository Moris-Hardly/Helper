/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calculator, LineChart, Camera, BookOpen, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

export function MathTools() {
  const [activeTab, setActiveTab] = useState<'calc' | 'graph' | 'photo'>('calc');
  const { lang, t } = useLanguage();

  return (
    <div className="flex-1 bg-background overflow-y-auto pb-20">
      <div className="bg-primary/10 border-b border-border/50 py-16 mb-12">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 italic italic">{t('lab.title')}</h1>
          <p className="text-muted-foreground max-w-xl text-lg opacity-80 uppercase tracking-widest text-[10px] font-bold">{t('lab.desc')}</p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-wrap gap-4 mb-12">
          {[
            { id: 'calc', label: lang === 'uk' ? 'Калькулятор' : 'Calculator', icon: Calculator },
            { id: 'graph', label: lang === 'uk' ? 'Графіки' : 'Graphs', icon: LineChart },
            { id: 'photo', label: lang === 'uk' ? 'PhotoMath' : 'PhotoMath', icon: Camera },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                variant={isActive ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab.id as any)}
                className="rounded-xl px-8 h-12 uppercase tracking-widest font-bold text-[10px]"
              >
                <Icon size={16} className="mr-2" />
                {tab.label}
              </Button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'calc' && (
            <motion.div
              key="calc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-md mx-auto"
            >
              <SimpleCalculator />
            </motion.div>
          )}

          {activeTab === 'graph' && (
            <motion.div
              key="graph"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <GraphingCalculator />
            </motion.div>
          )}

          {activeTab === 'photo' && (
            <motion.div
              key="photo"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <PhotoMathMimic />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SimpleCalculator() {
  const [display, setDisplay] = useState('0');
  const [formula, setFormula] = useState('');

  const handleClick = (value: string) => {
    if (value === 'C') {
      setDisplay('0');
      setFormula('');
    } else if (value === '=') {
      try {
        // Simple eval for demo purposes
        // eslint-disable-next-line no-eval
        const result = eval(formula.replace('×', '*').replace('÷', '/'));
        setDisplay(String(result));
        setFormula(String(result));
      } catch {
        setDisplay('Error');
      }
    } else {
      if (display === '0') setDisplay(value);
      else setDisplay(display + value);
      setFormula(formula + value);
    }
  };

  const buttons = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '-',
    '0', '.', '=', '+',
    'C'
  ];

  return (
    <Card className="border-border/50 shadow-2xl bg-card rounded-3xl overflow-hidden border-2">
      <CardContent className="p-0">
        <div className="bg-muted/30 p-8 text-right flex flex-col justify-end h-32 border-b border-border/50">
          <div className="text-sm text-muted-foreground opacity-50 font-mono mb-2">{formula || '0'}</div>
          <div className="text-4xl font-black italic tracking-tighter">{display}</div>
        </div>
        <div className="grid grid-cols-4 p-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={cn(
                "h-16 rounded-2xl text-xl font-bold transition-all shadow-sm",
                btn === '=' ? "bg-primary text-primary-foreground col-span-1 shadow-lg" : 
                btn === 'C' ? "bg-red-500/10 text-red-500 hover:bg-red-500/20" :
                "bg-muted/50 hover:bg-accent text-foreground"
              )}
            >
              {btn}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function GraphingCalculator() {
  const [func, setFunc] = useState('x * x');
  const { lang } = useLanguage();
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-1">
        <h3 className="text-2xl font-black uppercase tracking-tight mb-4 italic">{lang === 'uk' ? 'Побудова графіків' : 'Graph Plotting'}</h3>
        <p className="text-muted-foreground text-sm mb-6 uppercase tracking-widest opacity-60 font-bold text-[10px]">
          {lang === 'uk' ? 'Введіть функцію (наприклад, x*x або sin(x))' : 'Enter a function (e.g., x*x or sin(x))'}
        </p>
        <div className="space-y-4">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-bold italic">f(x) =</div>
            <Input 
              value={func} 
              onChange={(e) => setFunc(e.target.value)}
              className="pl-20 h-14 rounded-2xl bg-card shadow-xl border-2 border-border/50 focus:border-primary font-bold"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
             <Button variant="outline" onClick={() => setFunc('Math.sin(x)')} className="rounded-xl text-[10px] uppercase tracking-widest font-bold">sin(x)</Button>
             <Button variant="outline" onClick={() => setFunc('Math.cos(x)')} className="rounded-xl text-[10px] uppercase tracking-widest font-bold">cos(x)</Button>
             <Button variant="outline" onClick={() => setFunc('Math.abs(x)')} className="rounded-xl text-[10px] uppercase tracking-widest font-bold">|x|</Button>
             <Button variant="outline" onClick={() => setFunc('x*x*x')} className="rounded-xl text-[10px] uppercase tracking-widest font-bold">x³</Button>
          </div>
        </div>
      </div>
      <div className="lg:col-span-2">
        <Card className="aspect-square bg-card border-border/50 shadow-2xl rounded-3xl flex items-center justify-center p-8 border-2 relative overflow-hidden group">
           <div className="absolute inset-0 bg-primary/5 opacity-50" />
           <div className="relative z-10 text-center">
              <LineChart size={80} className="mx-auto text-primary/30 mb-6 group-hover:scale-110 transition-transform" />
              <div className="font-black text-2xl uppercase tracking-tighter italic mb-2">{lang === 'uk' ? 'Система координат' : 'Coordinate System'}</div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground opacity-60 font-bold">
                 {lang === 'uk' ? `Графік функції ${func} буде побудовано тут` : `Graph of ${func} will be plotted here`}
              </p>
           </div>
        </Card>
      </div>
    </div>
  );
}

function PhotoMathMimic() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { lang } = useLanguage();

  const startScan = () => {
    setScanning(true);
    setResult(null);
    setTimeout(() => {
      setScanning(false);
      setResult('x = 5 \n y = 2');
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h3 className="text-3xl font-black uppercase tracking-tight mb-4 italic">PhotoMath Pro</h3>
      <p className="text-muted-foreground text-sm mb-12 uppercase tracking-widest opacity-60 font-bold text-[10px]">
        {lang === 'uk' ? 'Просто наведіть камеру на задачу' : 'Simply point the camera at the problem'}
      </p>
      
      <div className="relative aspect-video rounded-3xl bg-black border-4 border-primary overflow-hidden shadow-2xl mb-12 group">
        {!scanning && !result && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
             <Camera size={64} className="text-white/20 mb-4 group-hover:scale-110 transition-transform" />
             <Button onClick={startScan} className="rounded-full px-12 h-14 bg-primary hover:bg-primary/90 text-[10px] uppercase tracking-widest font-black italic">
               {lang === 'uk' ? 'Увімкнути камеру' : 'Enable Camera'}
             </Button>
          </div>
        )}

        {scanning && (
          <>
            <motion.div 
              initial={{ top: '0%' }}
              animate={{ top: '100%' }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_20px_var(--primary)] z-10"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
               <div className="w-64 h-32 border-2 border-dashed border-primary animate-pulse flex items-center justify-center text-primary text-[10px] font-bold uppercase tracking-widest">
                 {lang === 'uk' ? 'Аналіз задачі...' : 'Analyzing problem...'}
               </div>
            </div>
          </>
        )}

        {result && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 p-8">
             <div className="text-primary font-bold uppercase tracking-widest text-[10px] mb-4">
               {lang === 'uk' ? 'Розв\'язок знайдено' : 'Solution found'}
             </div>
             <div className="text-4xl font-black italic tracking-tighter mb-8 whitespace-pre-line">{result}</div>
             <Button onClick={() => setResult(null)} variant="outline" className="rounded-full px-8 h-12 uppercase tracking-widest font-bold text-[10px]">
               {lang === 'uk' ? 'Нова задача' : 'New Problem'}
             </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
         <div className="p-4 rounded-2xl bg-card border border-border/50 flex gap-4 items-center">
            <div className="p-2 bg-primary/10 rounded-lg text-primary"><Search size={18}/></div>
            <div className="text-[10px] uppercase font-bold tracking-widest opacity-70">
              {lang === 'uk' ? 'Розпізнавання тексту' : 'Text Recognition'}
            </div>
         </div>
         <div className="p-4 rounded-2xl bg-card border border-border/50 flex gap-4 items-center">
            <div className="p-2 bg-primary/10 rounded-lg text-primary"><BookOpen size={18}/></div>
            <div className="text-[10px] uppercase font-bold tracking-widest opacity-70">
              {lang === 'uk' ? 'Довідник формул' : 'Formula Reference'}
            </div>
         </div>
      </div>
    </div>
  );
}

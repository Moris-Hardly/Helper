/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Github, Mail, Award, Star, Code, Zap, Trophy, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

import { useLanguage } from '@/context/LanguageContext';

export function AboutOwner() {
  const { lang, t } = useLanguage();
  
  // Game stats
  const level = 12;
  const xp = 2450;
  const nextLevelXp = 3000;
  const progress = (xp / nextLevelXp) * 100;

  return (
    <div className="flex-1 bg-background overflow-y-auto">
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -skew-y-6 translate-y-24" />
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20 rotate-3 bg-muted">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2574&auto=format&fit=crop" 
                  alt="Danylo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground p-4 rounded-2xl shadow-xl font-black italic text-2xl rotate-12 flex items-center gap-2 border-4 border-background">
                LVL {level}
              </div>
            </motion.div>
            
            <div className="flex-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6 shadow-sm font-bold">
                  {lang === 'uk' ? 'Розробник-візіонер' : 'Visionary Developer'}
                </div>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 italic italic">{lang === 'uk' ? 'Данило' : 'Danylo'}</h1>
                
                <div className="mb-8 space-y-4 max-w-md">
                   <div className="flex justify-between text-[10px] uppercase font-black tracking-widest opacity-60">
                      <span>{t('level.xp')}</span>
                      <span>{xp} / {nextLevelXp} XP</span>
                   </div>
                   <Progress value={progress} className="h-3 rounded-full bg-muted border border-border/50" />
                   <div className="flex gap-4">
                      <div className="flex items-center gap-1 text-xs font-bold text-yellow-500">
                         <Zap size={14} fill="currentColor" /> 15 DAY STREAK
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-primary">
                         <Trophy size={14} /> 8 AWARDS
                      </div>
                   </div>
                </div>

                <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed font-bold uppercase tracking-widest text-[10px] opacity-70">
                  {t('about.desc')}
                </p>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <a href="mailto:legdanilo290@gmail.com">
                    <Button className="rounded-full px-8 shadow-lg shadow-primary/20 h-14 uppercase tracking-widest font-black text-[12px] italic bg-primary hover:bg-primary/90">
                      {lang === 'uk' ? 'Зв\'язатися з Данилом' : 'Contact Danylo'}
                    </Button>
                  </a>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="rounded-full w-14 h-14 border-2"><Github size={20}/></Button>
                    <a href="mailto:legdanilo290@gmail.com">
                      <Button variant="outline" size="icon" className="rounded-full w-14 h-14 border-2"><Mail size={20}/></Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-background/50 border-border/50 shadow-xl rounded-2xl overflow-hidden group border-2">
              <CardContent className="p-8 text-center sm:text-left">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform shadow-sm mx-auto sm:mx-0">
                  <TrendingUp size={28}/>
                </div>
                <h4 className="font-black uppercase tracking-tight mb-2 italic text-xl">{lang === 'uk' ? 'Моя Місія' : 'My Mission'}</h4>
                <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px] leading-relaxed opacity-70">
                  {lang === 'uk' ? 'Я створюю Teenage Helper, щоб кожен тинейджер мав доступ до найкращих інструментів навчання без застарілих обмежень.' : 'I create Teenage Helper so every teenager has access to the best learning tools without outdated restrictions.'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-background/50 border-border/50 shadow-xl rounded-2xl overflow-hidden group border-2">
              <CardContent className="p-8 text-center sm:text-left">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform shadow-sm mx-auto sm:mx-0">
                  <Star size={28}/>
                </div>
                <h4 className="font-black uppercase tracking-tight mb-2 italic text-xl">{lang === 'uk' ? 'Про код' : 'About Code'}</h4>
                <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px] leading-relaxed opacity-70">
                  {lang === 'uk' ? 'Ти бачиш результат роботи з TypeScript, React та Tailwind CSS. Я пишу сучасний код для сучасних людей.' : 'You see the result of work with TypeScript, React, and Tailwind CSS. I write modern code for modern people.'}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background/50 border-border/50 shadow-xl rounded-2xl overflow-hidden group border-2">
              <CardContent className="p-8 text-center sm:text-left">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform shadow-sm mx-auto sm:mx-0">
                  <Code size={28}/>
                </div>
                <h4 className="font-black uppercase tracking-tight mb-2 italic text-xl">{lang === 'uk' ? 'Інновації' : 'Innovation'}</h4>
                <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px] leading-relaxed opacity-70">
                  {lang === 'uk' ? 'Штучний Інтелект (Нейрон) — це лише початок. Ми будуємо майбутнє освіти разом.' : 'Artificial Intelligence (Neuron) is just the beginning. We are building the future of education together.'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

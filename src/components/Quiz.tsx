/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Question } from '../types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizProps {
  questions: Question[];
}

import { useLanguage } from '@/context/LanguageContext';

import { db, auth } from '../lib/firebase';
import { doc, updateDoc, increment, getDoc, setDoc } from 'firebase/firestore';

export function Quiz({ questions }: QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);
  const { lang, t } = useLanguage();

  const awardXP = async (amount: number) => {
    const user = auth.currentUser;
    if (!user) return;

    const userRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userRef, {
        xp: increment(amount)
      });
      console.log(`Awarded ${amount} XP`);
    } catch (e) {
      // If XP field doesn't exist yet, we might need a set fallback, 
      // but the login logic already creates the doc.
      console.error("XP update failed", e);
    }
  };

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedAnswer(idx);
    setIsAnswered(true);
    if (idx === questions[currentIdx].correctAnswer) {
      setScore(s => s + 1);
      awardXP(100); // 100 XP per correct answer
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(c => c + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      if (score === questions.length) {
        awardXP(500); // 500 XP bonus for perfect score
      }
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const progress = ((currentIdx) / questions.length) * 100;

  if (showResult) {
    return (
      <Card className="max-w-2xl mx-auto shadow-2xl border-border/50 bg-card rounded-3xl">
        <CardContent className="pt-10 pb-10 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-2 italic">{lang === 'uk' ? 'Тест завершено!' : 'Quiz Completed!'}</h2>
            <p className="text-5xl font-black text-primary my-6 italic leading-none">
              {score} / {questions.length}
            </p>
            <p className="text-muted-foreground mb-8 text-xs uppercase tracking-widest font-bold opacity-70 text-center leading-relaxed">
              {score === questions.length 
                ? (lang === 'uk' ? 'Відмінний результат! Ви справжній знавець.' : 'Excellent result! You are a true expert.') 
                : score > questions.length / 2 
                  ? (lang === 'uk' ? 'Гарний результат, але є куди рости.' : 'Good result, but there is room for improvement.') 
                  : (lang === 'uk' ? 'Спробуйте ще раз, щоб закріпити знання.' : 'Try again to reinforce your knowledge.')}
            </p>
            <Button onClick={reset} className="rounded-2xl h-12 px-8 uppercase tracking-widest font-bold text-[10px]">
              <RefreshCcw className="mr-2 h-3 w-3" />
              {lang === 'uk' ? 'Пройти знову' : 'Start Over'}
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    );
  }

  const q = questions[currentIdx];
  const qText = lang === 'en' && q.textEn ? q.textEn : q.text;
  const qOptions = lang === 'en' && q.optionsEn ? q.optionsEn : q.options;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6 px-1">
        <div className="flex justify-between items-center mb-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 italic">
          <span>{lang === 'uk' ? 'Запитання' : 'Question'} {currentIdx + 1} / {questions.length}</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2 rounded-full overflow-hidden" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-border/50 shadow-2xl bg-card/80 backdrop-blur-sm overflow-hidden rounded-3xl">
            <CardHeader className="bg-primary/5 border-b border-border/50 p-6 md:p-8">
              <CardTitle className="text-xl md:text-2xl leading-tight italic font-black uppercase tracking-tighter">
                {qText}
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 p-6 md:p-8 bg-card/40">
              {qOptions.map((opt, idx) => {
                const isCorrect = idx === q.correctAnswer;
                const isSelected = idx === selectedAnswer;
                
                let variantClass = "border-border/50 hover:bg-accent text-foreground hover:border-primary/50 shadow-sm";
                if (isAnswered) {
                  if (isCorrect) variantClass = "border-green-500 bg-green-500/10 text-green-700 dark:text-green-400";
                  else if (isSelected) variantClass = "border-red-500 bg-red-500/10 text-red-700 dark:text-red-400";
                  else variantClass = "border-border/10 opacity-30";
                }

                return (
                  <motion.button
                    key={idx}
                    whileHover={!isAnswered ? { x: 5 } : {}}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    onClick={() => handleSelect(idx)}
                    disabled={isAnswered}
                    className={cn(
                      "flex items-center justify-between p-5 rounded-2xl border-2 transition-all text-left font-bold text-xs uppercase tracking-wider h-16 md:h-20",
                      variantClass
                    )}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && <CheckCircle2 className="text-green-500 h-6 w-6" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500 h-6 w-6" />}
                  </motion.button>
                );
              })}
            </CardContent>
            {isAnswered && (
              <CardContent className="p-8 pt-0 flex justify-end bg-card/40">
                <Button onClick={handleNext} className="rounded-2xl h-12 px-12 uppercase tracking-widest font-bold text-[10px] shadow-lg shadow-primary/20">
                  {currentIdx + 1 < questions.length ? (lang === 'uk' ? 'Далі' : 'Next') : (lang === 'uk' ? 'Завершити' : 'Finish')}
                </Button>
              </CardContent>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

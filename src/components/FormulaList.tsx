/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';
import { Formula } from '../types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';

interface FormulaListProps {
  formulas: Formula[];
}

export function FormulaList({ formulas }: FormulaListProps) {
  const { lang } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {formulas.map((formula, idx) => {
        const name = lang === 'en' && formula.nameEn ? formula.nameEn : formula.name;
        const description = lang === 'en' && formula.descriptionEn ? formula.descriptionEn : formula.description;
        
        return (
          <motion.div
            key={formula.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="h-full border-border/50 hover:border-primary/50 transition-all bg-card/50 overflow-hidden rounded-2xl group shadow-sm hover:shadow-xl">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    {formula.serialNumber && (
                      <div className="text-[8px] font-black tracking-[0.2em] text-primary bg-primary/10 w-fit px-2 py-0.5 rounded mb-2 border border-primary/20">
                        {formula.serialNumber}
                      </div>
                    )}
                    <CardTitle className="text-lg font-black uppercase tracking-tight italic">{name}</CardTitle>
                  </div>
                  <a 
                    href={formula.wikiUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-full hover:bg-primary/10"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/5 p-8 rounded-xl flex justify-center mb-4 border border-border/30 group-hover:bg-primary/10 transition-colors">
                  <div className="text-2xl text-primary overflow-x-auto overflow-y-hidden py-2 px-4 custom-scrollbar">
                    <InlineMath math={formula.latex} />
                  </div>
                </div>
                <CardDescription className="text-muted-foreground font-medium uppercase tracking-widest text-[9px] leading-relaxed opacity-70">
                  {description}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

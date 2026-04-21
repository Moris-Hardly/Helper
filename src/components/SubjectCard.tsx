/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Subject } from '../types';
import * as Icons from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';

interface SubjectCardProps {
  subject: Subject;
  index: number;
}

export function SubjectCard({ subject, index }: SubjectCardProps) {
  const IconComponent = (Icons as any)[subject.icon] || Icons.BookOpen;
  const { lang, t } = useLanguage();

  const name = lang === 'en' && subject.nameEn ? subject.nameEn : subject.name;
  const description = lang === 'en' && subject.descriptionEn ? subject.descriptionEn : subject.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="overflow-hidden border border-border/50 transition-all hover:border-primary hover:shadow-xl bg-card/50 backdrop-blur-sm group rounded-3xl">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:rotate-12 transition-transform shadow-sm">
              <IconComponent size={24} />
            </div>
            <CardTitle className="text-xl font-black uppercase tracking-tighter italic">{name}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-muted-foreground mb-6 uppercase tracking-widest text-[10px] font-medium leading-relaxed opacity-70">
            {description}
          </CardDescription>
          <div className="flex flex-col gap-2">
            <Link 
              to={`/subject/${subject.id}`} 
              className={cn(buttonVariants({ variant: 'default' }), "w-full bg-primary hover:bg-primary/90 rounded-2xl h-12 font-bold uppercase tracking-widest text-[10px]")}
            >
              {lang === 'uk' ? 'Вивчати' : 'Study'}
            </Link>
            <a 
              href={subject.wikipediaUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: 'outline' }), "w-full rounded-2xl h-12 font-bold uppercase tracking-widest text-[10px]")}
            >
              <Icons.ExternalLink className="mr-2 h-3 w-3" />
              {lang === 'uk' ? 'Вікіпедія' : 'Wikipedia'}
            </a>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

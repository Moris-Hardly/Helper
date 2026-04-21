/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'uk' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  uk: {
    'nav.home': 'Головна',
    'nav.lab': 'Лабораторія',
    'nav.about': 'Про автора',
    'nav.admin': 'Адмін',
    'nav.login': 'Увійти',
    'nav.logout': 'Вийти',
    'hero.title': 'Сьогоднішній Фокус',
    'hero.cta': 'Почати навчання',
    'hero.all': 'Всі предмети',
    'home.search': 'Пошук предметів...',
    'home.subjects': 'Ресурсний центр',
    'footer.desc': 'Потужна освітня платформа для тінейджерів. Знання, інновації та успіх без кордонів.',
    'footer.disciplines': 'Дисципліни',
    'footer.platform': 'Платформа',
    'footer.copyright': '© 2026 Teenage Helper. Проект Данила.',
    'lab.title': 'Лабораторія',
    'lab.desc': 'Інструменти для швидкого розв\'язання задач',
    'about.desc': 'Я Данило, розробник та візіонер Teenage Helper. Я вірю, що навчання має бути захопливим, як гра. Мій проект допомагає молоді ставати сильнішими кожен день.',
    'about.purpose': 'Я створюю інновації для майбутнього. Teenage Helper — це твій ключ до успіху в цифровому світі.',
    'admin.title': 'Борд Управління',
    'chat.neuron': 'Нейрон (Твій ШІ)',
    'chat.placeholder': 'Запитай Нейрона про що завгодно...',
    'level.rank': 'Ранг',
    'level.xp': 'Досвід',
    'level.next': 'До наступного рівня',
    'formula.collection': 'Збірник формул',
    'formula.database': 'База знань',
    'theme.switch': 'Стиль',
  },
  en: {
    'nav.home': 'Home',
    'nav.lab': 'Laboratory',
    'nav.about': 'About Danylo',
    'nav.admin': 'Admin',
    'nav.login': 'Login',
    'nav.logout': 'Logout',
    'hero.title': 'Digital Future',
    'hero.cta': 'Get Started',
    'hero.all': 'All Subjects',
    'home.search': 'Search subjects...',
    'home.subjects': 'Learning Center',
    'footer.desc': 'Powerful educational platform for teenagers. Knowledge, innovation, and success without borders.',
    'footer.disciplines': 'Disciplines',
    'footer.platform': 'Platform',
    'footer.copyright': '© 2026 Teenage Helper. Project by Danylo.',
    'lab.title': 'Lab Tools',
    'lab.desc': 'Tools for quick problem solving',
    'about.desc': 'I am Danylo, the developer and visionary of Teenage Helper. I believe learning should be as exciting as a game. My project helps youth become stronger every day.',
    'about.purpose': 'I create innovations for the future. Teenage Helper is your key to success in the digital world.',
    'admin.title': 'Management Board',
    'chat.neuron': 'Neuron (Your AI)',
    'chat.placeholder': 'Ask Neuron anything...',
    'level.rank': 'Rank',
    'level.xp': 'Experience',
    'level.next': 'Next Level',
    'formula.collection': 'Formula Collection',
    'formula.database': 'Knowledge Base',
    'theme.switch': 'Style',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('uk');

  const t = (key: string) => {
    return translations[lang][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

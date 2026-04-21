/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Subject } from '../types';

export const SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Математика',
    description: 'Алгебра, геометрія та тригонометрія для старших класів.',
    icon: 'Calculator',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Алгебра',
    formulas: [
      {
        id: 'quadratic',
        serialNumber: 'M-01',
        name: 'Квадратне рівняння',
        latex: 'ax^2 + bx + c = 0',
        description: 'Корені: x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Квадратне_рівняння'
      },
      {
        id: 'pythagorean',
        serialNumber: 'M-02',
        name: 'Теорема Піфагора',
        latex: 'a^2 + b^2 = c^2',
        description: 'У прямокутному трикутнику квадрат гіпотенузи дорівнює сумі квадратів катетів.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Теорема_Піфагора'
      },
      {
        id: 'trig-identity',
        serialNumber: 'M-03',
        name: 'Основна тригонометрична тотожність',
        latex: '\\sin^2(x) + \\cos^2(x) = 1',
        description: 'Фундаментальна тотожність, що пов’язує синус і косинус одного кута.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Список_тригонометричних_тотожностей'
      },
      {
        id: 'area-circle',
        serialNumber: 'M-04',
        name: 'Площа круга',
        latex: 'S = \\pi r^2',
        description: 'Площа круга дорівнює добутку π на квадрат радіуса.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Коло'
      },
      {
        id: 'log-def',
        serialNumber: 'M-05',
        name: 'Визначення логарифму',
        latex: '\\log_a(b) = c \\iff a^c = b',
        description: 'Показник степеня, до якого треба піднести основу, щоб отримати число.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Логарифм'
      }
    ],
    quiz: [
      {
        id: 'q1',
        text: 'Чому дорівнює значення числа π (округлено)?',
        options: ['3.14', '2.71', '1.61', '0.5'],
        correctAnswer: 0
      },
      {
        id: 'q2',
        text: 'Як називається сторона прямокутного трикутника, що лежить навпроти прямого кута?',
        options: ['Катет', 'Гіпотенуза', 'Медіана', 'Бісектриса'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'physics',
    name: 'Фізика',
    description: 'Механіка, термодинаміка та електрика.',
    icon: 'Zap',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Фізика',
    formulas: [
      {
        id: 'newton2',
        serialNumber: 'P-01',
        name: 'Другий закон Ньютона',
        latex: 'F = m \\cdot a',
        description: 'Сила дорівнює добутку маси на прискорення.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Закони_Ньютона'
      },
      {
        id: 'einstein',
        serialNumber: 'P-02',
        name: 'Еквівалентність маси та енергії',
        latex: 'E = mc^2',
        description: 'Знаменита формула Ейнштейна.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/E%3Dmc2'
      },
      {
        id: 'ohm',
        serialNumber: 'P-03',
        name: 'Закон Ома',
        latex: 'I = \\frac{U}{R}',
        description: 'Сила струму прямо пропорційна напрузі та обернено пропорційна опору.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Закон_Ома'
      },
      {
        id: 'kinetic-energy',
        serialNumber: 'P-04',
        name: 'Кінетична енергія',
        latex: 'E_k = \\frac{1}{2}mv^2',
        description: 'Енергія руху тіла.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Кінетична_енергія'
      },
      {
        id: 'pressure',
        serialNumber: 'P-05',
        name: 'Тиск',
        latex: 'p = \\frac{F}{S}',
        description: 'Фізична величина, що дорівнює відношенню сили до площі поверхні.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Тиск'
      }
    ],
    quiz: [
      {
        id: 'q1',
        text: 'В чому вимірюється сила струму?',
        options: ['Вольтах', 'Омах', 'Амперах', 'Ватах'],
        correctAnswer: 2
      },
      {
        id: 'q2',
        text: 'Хто сформулював закон всесвітнього тяжіння?',
        options: ['Ейнштейн', 'Ньютон', 'Паскаль', 'Джоуль'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Хімія',
    description: 'Неорганічна та органічна хімія.',
    icon: 'FlaskConical',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Хімія',
    formulas: [
      {
        id: 'ideal-gas',
        serialNumber: 'C-01',
        name: 'Рівняння Клапейрона-Менделєєва',
        latex: 'PV = nRT',
        description: 'Рівняння стану ідеального газу.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Рівняння_стану_ідеального_газу'
      },
      {
        id: 'molar-mass',
        serialNumber: 'C-02',
        name: 'Кількість речовини',
        latex: 'n = \\frac{m}{M}',
        description: 'Зв’язок маси та кількості речовини через молярну масу.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Кількість_речовини'
      },
      {
        id: 'density',
        serialNumber: 'C-03',
        name: 'Густина речовини',
        latex: '\\rho = \\frac{m}{V}',
        description: 'Відношення маси тіла до його об’єму.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Густина'
      },
      {
        id: 'ph-def',
        serialNumber: 'C-04',
        name: 'Водневий показник (pH)',
        latex: 'pH = -\\log[H^+]',
        description: 'Міра кислотності середовища.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/PH'
      }
    ],
    quiz: [
      {
        id: 'q1',
        text: 'Яку речовину називають "універсальним розчинником"?',
        options: ['Спирт', 'Кислота', 'Вода', 'Олія'],
        correctAnswer: 2
      },
      {
        id: 'q2',
        text: 'Який хімічний елемент перший у таблиці Менделєєва?',
        options: ['Гелій', 'Кисень', 'Водень', 'Вуглець'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'biology',
    name: 'Біологія',
    description: 'Вивчення живих організмів та їх взаємодії.',
    icon: 'Dna',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Біологія',
    formulas: [],
    quiz: [
      {
        id: 'q1',
        text: 'Як називається основна одиниця будови всіх живих організмів?',
        options: ['Атом', 'Молекула', 'Клітина', 'Орган'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'medicine',
    name: 'Медицина',
    description: 'Основи першої допомоги, анатомія та здоров’я людини.',
    icon: 'Stethoscope',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Медицина',
    formulas: [],
    quiz: [
      {
        id: 'q1',
        text: 'Який нормальний артеріальний тиск у дорослої людини?',
        options: ['120/80', '140/90', '100/60', '160/100'],
        correctAnswer: 0
      }
    ]
  },
  {
    id: 'defense',
    name: 'Захист України',
    description: 'Військова підготовка, цивільний захист та домедична допомога.',
    icon: 'ShieldCheck',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Захист_України_(предмет)',
    formulas: [],
    quiz: [
      {
        id: 'q1',
        text: 'Що таке тактична медицина?',
        options: ['Лікування в лікарні', 'Допомога на полі бою', 'Ветеринарія', 'Спорт'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'history',
    name: 'Історія України',
    description: 'Від стародавніх часів до сучасності.',
    icon: 'History',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Історія_України',
    formulas: [],
    quiz: [
      {
        id: 'q1',
        text: 'У якому році Україна проголосила незалежність?',
        options: ['1990', '1991', '1992', '1989'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'it',
    name: 'Інформатика',
    description: 'Програмування, алгоритми та цифрова грамотність.',
    icon: 'Monitor',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Інформатика',
    formulas: [
      {
        id: 'binary',
        name: 'Переведення в двійкову систему',
        latex: '10_{10} = 1010_2',
        description: 'Основа цифрового світу.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Двійкова_система_числення'
      }
    ],
    quiz: [
      {
        id: 'q1',
        text: 'Яка мова програмування найпопулярніша для вебу?',
        options: ['C++', 'JavaScript', 'Pascal', 'Swift'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'literature-ua',
    name: 'Укр. література',
    description: 'Класика та сучасність українського слова.',
    icon: 'Book',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Українська_література',
    formulas: [],
    quiz: []
  },
  {
    id: 'literature-world',
    name: 'Світ. література',
    description: 'Шедеври світової літературної спадщини.',
    icon: 'Globe',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Світова_література',
    formulas: [],
    quiz: []
  },
  {
    id: 'english',
    name: 'Англійська мова',
    description: 'Граматика, лексика та розмовна практика.',
    icon: 'Languages',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Англійська_мова',
    formulas: [],
    quiz: []
  },
  {
    id: 'ukrainian-language',
    name: 'Українська мова',
    nameEn: 'Ukrainian Language',
    description: 'Основи грамотності, морфологія та синтаксис.',
    descriptionEn: 'Basics of literacy, morphology, and syntax.',
    icon: 'Type',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Українська_мова',
    formulas: [],
    quiz: []
  },
  {
    id: 'world-history',
    name: 'Всесвітня історія',
    nameEn: 'World History',
    description: 'Ключові події світової історії від давнини до сьогодні.',
    descriptionEn: 'Key events of world history from ancient times to today.',
    icon: 'Globe2',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Всесвітня_історія',
    formulas: [],
    quiz: []
  },
  {
    id: 'law',
    name: 'Правознавство',
    nameEn: 'Jurisprudence',
    description: 'Основи держави та права, права людини та закони України.',
    descriptionEn: 'Basics of state and law, human rights, and laws of Ukraine.',
    icon: 'Scale',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Правознавство',
    formulas: [],
    quiz: []
  },
  {
    id: 'economics',
    name: 'Економіка',
    nameEn: 'Economics',
    description: 'Як працює ринок, ресурси та фінансова грамотність.',
    descriptionEn: 'How the market works, resources, and financial literacy.',
    icon: 'TrendingUp',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Економіка',
    formulas: [],
    quiz: []
  },
  {
    id: 'civic-education',
    name: 'Громадянська освіта',
    nameEn: 'Civic Education',
    description: 'Роль громадянина в суспільстві, демократія та медіаграмотність.',
    descriptionEn: 'The role of a citizen in society, democracy, and media literacy.',
    icon: 'Users',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Громадянська_освіта',
    formulas: [],
    quiz: []
  },
  {
    id: 'astronomy',
    name: 'Астрономія',
    nameEn: 'Astronomy',
    description: 'Вивчення небесних тіл та будови Всесвіту.',
    descriptionEn: 'Study of celestial bodies and the structure of the Universe.',
    icon: 'Star',
    wikipediaUrl: 'https://uk.wikipedia.org/wiki/Астрономія',
    formulas: [
      {
        id: 'kepler3',
        name: 'Третій закон Кеплера',
        latex: '\\frac{T_1^2}{T_2^2} = \\frac{a_1^3}{a_2^3}',
        description: 'Періоди обертання планет та їхні відстані до Сонця.',
        wikiUrl: 'https://uk.wikipedia.org/wiki/Закони_Кеплера'
      }
    ],
    quiz: []
  }
];

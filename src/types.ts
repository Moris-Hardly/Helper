/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Formula {
  id: string;
  serialNumber?: string;
  name: string;
  nameEn?: string;
  latex: string;
  description: string;
  descriptionEn?: string;
  wikiUrl: string;
}

export interface Question {
  id: string;
  text: string;
  textEn?: string;
  options: string[];
  optionsEn?: string[];
  correctAnswer: number;
}

export interface Subject {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  icon: string;
  formulas: Formula[];
  quiz: Question[];
  wikipediaUrl: string;
}

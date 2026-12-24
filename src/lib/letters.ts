import { Hanken_Grotesk, Ma_Shan_Zheng, Young_Serif } from 'next/font/google';
const kop = Young_Serif({ weight: '400', subsets: ['latin'], variable: '--kop' });
const tekst = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--tekst' });
const penseel = Ma_Shan_Zheng({ weight: '400', preload: false, variable: '--penseel' });
export const LETTERS = `${kop.variable} ${tekst.variable} ${penseel.variable}`;

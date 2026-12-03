export type ChapterTheme = 'dark' | 'light';

export interface ChapterMeta {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  theme: ChapterTheme;
}

export const BRAND = {
  name: 'Geomar Alfaiataria',
  shortName: 'Geomar',
  contactPerson: 'Rafaela',
  whatsappNumber: '5547996861195',
  phoneDisplay: '(47) 99686-1195 (Rafaela)',
  instagramHandle: '@geomar_alfaiataria',
  instagramUrl: 'https://instagram.com/geomar_alfaiataria',
  tagline: 'Mais de 20 anos de tradição em alfaiataria sob medida.',
} as const;

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'capitulo-01',
    number: '01',
    shortLabel: 'Abertura',
    title: 'Geomar Alfaiataria',
    theme: 'dark',
  },
  {
    id: 'capitulo-02',
    number: '02',
    shortLabel: 'Quem Somos',
    title: 'História da Marca',
    theme: 'light',
  },
  {
    id: 'capitulo-03',
    number: '03',
    shortLabel: 'Masculino',
    title: 'Modelos Masculinos',
    theme: 'light',
  },
  {
    id: 'capitulo-04',
    number: '04',
    shortLabel: 'Feminino',
    title: 'Modelos Femininos',
    theme: 'light',
  },
  {
    id: 'capitulo-05',
    number: '05',
    shortLabel: 'Infantil',
    title: 'Modelo Infantil',
    theme: 'light',
  },
  {
    id: 'capitulo-06',
    number: '06',
    shortLabel: 'Tecidos',
    title: 'Matérias-Primas',
    theme: 'light',
  },
  {
    id: 'capitulo-07',
    number: '07',
    shortLabel: 'Confecção',
    title: 'Como Funciona',
    theme: 'dark',
  },
  {
    id: 'capitulo-08',
    number: '08',
    shortLabel: 'Contato',
    title: 'Agende sua Prova',
    theme: 'light',
  },
];

import heroShirtImg from '../assets/images/hero-shirt.webp';
import atelierWhiteCuffImg from '../assets/images/atelier-white-cuff.webp';
import logoTransparentImg from '../assets/images/logo-geomar-transparent.webp';
import logoLightImg from '../assets/images/logo-geomar-light.webp';
import logoOriginalImg from '../assets/images/logo-geomar-original.webp';
import masculinoSlimImg from '../assets/images/masculino-slim.webp';
import masculinoTradicionalImg from '../assets/images/masculino-tradicional.webp';
import femininoTradicionalImg from '../assets/images/feminino-tradicional.webp';
import femininoVestidoImg from '../assets/images/feminino-vestido.webp';
import femininoSlimImg from '../assets/images/feminino-slim.webp';
import infantilBebeImg from '../assets/images/infantil-bebe.webp';
import infantilAzulImg from '../assets/images/infantil-azul.webp';
import infantilBrancoImg from '../assets/images/infantil-branco.webp';
import tecidoSarjaImg from '../assets/images/tecido-sarja.webp';
import tecidoFlanelaImg from '../assets/images/tecido-flanela.webp';
import tecidoLinhoImg from '../assets/images/tecido-linho.webp';
import tecidoTricolineImg from '../assets/images/tecido-tricoline.webp';
import processoTecidosImg from '../assets/images/processo-tecidos.webp';
import processoMoldesImg from '../assets/images/processo-moldes.webp';
import processoCosturaImg from '../assets/images/processo-costura.webp';

export interface CatalogImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GarmentModel {
  id: string;
  name: string;
  category: 'Masculino' | 'Feminino' | 'Infantil';
  whatsappSubject: string;
  points: string[];
  image: CatalogImage;
}

export interface FabricSwatch {
  id: string;
  name: string;
  occasionIds: string[];
  image: CatalogImage;
}

export interface FabricOccasion {
  id: string;
  title: string;
  description: string;
  fabricNames: string[];
}

export interface ProcessStep {
  id: string;
  label: string;
  detail: string;
  image: CatalogImage;
  caption: string;
}

export const BRAND_ASSETS = {
  logoTransparent: {
    src: logoTransparentImg,
    alt: 'Logotipo Geomar Alfaiataria com monograma GM, agulha e linha',
    width: 678,
    height: 516,
  } satisfies CatalogImage,
  logoLight: {
    src: logoLightImg,
    alt: 'Logotipo Geomar Alfaiataria em versão clara',
    width: 678,
    height: 516,
  } satisfies CatalogImage,
  logoOriginal: {
    src: logoOriginalImg,
    alt: 'Selo original Geomar Alfaiataria',
    width: 1004,
    height: 1004,
  } satisfies CatalogImage,
};

export const HERO_CONTENT = {
  wordmarkTop: 'GEOMAR',
  wordmarkBottom: 'ALFAIATARIA',
  image: {
    src: heroShirtImg,
    alt: 'Camisa social preta sob medida da Geomar Alfaiataria com acabamento artesanal',
    width: 1600,
    height: 1344,
  } satisfies CatalogImage,
  detailImage: {
    src: atelierWhiteCuffImg,
    alt: 'Detalhe de punho e costura em alfaiataria branca',
    width: 1200,
    height: 1800,
  } satisfies CatalogImage,
};

export const HERITAGE_CONTENT = {
  title: 'QUEM SOMOS?',
  story:
    'A essência da Geomar vem de Geraldo e Marli, meus avós, com mais de 20 anos de tradição em alfaiataria. Hoje, aliamos essa herança familiar para vestir você com elegância, conforto e caimento perfeito sob medida.',
  pillars: [
    { label: 'Origem', value: 'Geraldo & Marli' },
    { label: 'Legado', value: '+20 anos de tradição' },
    { label: 'Assinatura', value: 'Caimento sob medida' },
  ],
};

export const MENS_COLLECTION = {
  title: 'MODELOS MASCULINOS',
  customizationNote: 'Opções de personalização: mangas curtas ou compridas, com ou sem bolso.',
  models: [
    {
      id: 'masculino-slim',
      name: 'Slim',
      category: 'Masculino',
      whatsappSubject: 'modelo Slim masculino',
      points: [
        'Silhueta moderna e ajustada ao corpo;',
        'Elegância contemporânea e postura formal.',
      ],
      image: {
        src: masculinoSlimImg,
        alt: 'Camisa masculina modelo Slim preta com corte ajustado ao corpo',
        width: 717,
        height: 974,
      },
    },
    {
      id: 'masculino-tradicional',
      name: 'Tradicional',
      category: 'Masculino',
      whatsappSubject: 'modelo Tradicional masculino',
      points: [
        'Corte reto e atemporal;',
        'Conforto absoluto e liberdade de movimento;',
        'Ideal para rotinas intensas no escritório.',
      ],
      image: {
        src: masculinoTradicionalImg,
        alt: 'Camisa masculina modelo Tradicional branca com bolso e corte reto',
        width: 717,
        height: 974,
      },
    },
  ] satisfies GarmentModel[],
};

export const WOMENS_COLLECTION = {
  title: 'MODELOS FEMININOS',
  customizationNote: 'Opções de personalização: mangas curtas ou compridas, com ou sem bolso.',
  models: [
    {
      id: 'feminino-tradicional',
      name: 'Tradicional',
      category: 'Feminino',
      whatsappSubject: 'modelo Tradicional feminino',
      points: [
        'Corte fluido e ligeiramente mais solto para máximo conforto.',
        'Garante maior liberdade de movimentos durante a sua rotina.',
        'Ideal para o dia a dia e composições casuais elegantes.',
      ],
      image: {
        src: femininoTradicionalImg,
        alt: 'Camisa feminina modelo Tradicional listrada em azul e branco com corte fluido',
        width: 908,
        height: 1210,
      },
    },
    {
      id: 'feminino-vestido',
      name: 'Vestido',
      category: 'Feminino',
      whatsappSubject: 'modelo Vestido feminino',
      points: [
        'A união perfeita entre a formalidade da camisa clássica e a leveza de um vestido.',
        'Peça única, fluida e extremamente prática.',
        'Sofisticação garantida para os dias mais quentes ou momentos de lazer.',
      ],
      image: {
        src: femininoVestidoImg,
        alt: 'Camisa feminina modelo Vestido em tom bege leve para dias quentes e lazer',
        width: 610,
        height: 990,
      },
    },
    {
      id: 'feminino-slim',
      name: 'Slim',
      category: 'Feminino',
      whatsappSubject: 'modelo Slim feminino',
      points: [
        'Modelagem clássica estruturada com pences.',
        'Acompanha a silhueta com precisão e evita o repuxamento dos botões.',
        'Garante um visual impecável e altamente profissional para o ambiente corporativo.',
      ],
      image: {
        src: femininoSlimImg,
        alt: 'Camisa feminina modelo Slim branca estruturada com pences para ambiente corporativo',
        width: 615,
        height: 1120,
      },
    },
  ] satisfies GarmentModel[],
};

export const KIDS_COLLECTION = {
  title: 'MODELO INFANTIL',
  modelName: 'Tradicional',
  whatsappSubject: 'modelo Tradicional infantil',
  customizationNote: 'Opções de personalização: mangas curtas ou compridas, com ou sem bolso.',
  points: [
    'Modelagem desenhada especificamente para casamentos, batizados e momentos especiais.',
    'Assegura a elegância clássica característica da alfaiataria.',
    'Preserva a total liberdade de movimentos e o conforto indispensável para que a criança possa brincar.',
  ],
  images: [
    {
      src: infantilBebeImg,
      alt: 'Camisa infantil branca de manga longa para criança pequena',
      width: 431,
      height: 437,
    },
    {
      src: infantilAzulImg,
      alt: 'Camisa infantil azul clara de manga curta em ocasião festiva',
      width: 505,
      height: 576,
    },
    {
      src: infantilBrancoImg,
      alt: 'Camisa infantil branca de manga longa sob medida para casamentos e batizados',
      width: 416,
      height: 601,
    },
  ] satisfies CatalogImage[],
};

export const FABRICS_CONTENT = {
  title: 'MATÉRIAS-PRIMAS GEOMAR',
  subtitle: 'ESCOLHA O TECIDO IDEAL PARA O SEU MOMENTO',
  occasions: [
    {
      id: 'corporativo',
      title: 'Para o dia a dia corporativo:',
      description: 'Tricoline e Tecido Misto (Praticidade).',
      fabricNames: ['Tricoline', 'Tecido Misto'],
    },
    {
      id: 'termico',
      title: 'Para o conforto térmico (Dias frios):',
      description: 'Flanela e Sarja.',
      fabricNames: ['Flanela', 'Sarja'],
    },
    {
      id: 'frescor',
      title: 'Para frescor e elegância (Dias quentes):',
      description: 'Linho e Algodão puro.',
      fabricNames: ['Linho', 'Algodão puro'],
    },
  ] satisfies FabricOccasion[],
  swatches: [
    {
      id: 'sarja',
      name: 'Sarja',
      occasionIds: ['termico'],
      image: {
        src: tecidoSarjaImg,
        alt: 'Amostra de tecido Sarja com trama diagonal em tom creme',
        width: 416,
        height: 335,
      },
    },
    {
      id: 'flanela',
      name: 'Flanela',
      occasionIds: ['termico'],
      image: {
        src: tecidoFlanelaImg,
        alt: 'Amostra de tecido Flanela macia em padrão xadrez rosa e off-white',
        width: 440,
        height: 331,
      },
    },
    {
      id: 'linho',
      name: 'Linho',
      occasionIds: ['frescor'],
      image: {
        src: tecidoLinhoImg,
        alt: 'Amostra de tecido Linho natural com textura rústica sofisticada',
        width: 285,
        height: 220,
      },
    },
    {
      id: 'tricoline',
      name: 'Tricoline',
      occasionIds: ['corporativo', 'frescor'],
      image: {
        src: tecidoTricolineImg,
        alt: 'Amostra de tecido Tricoline branco de toque liso e refinado',
        width: 465,
        height: 398,
      },
    },
  ] satisfies FabricSwatch[],
};

export const PROCESS_CONTENT = {
  title: 'COMO FUNCIONA?',
  blueprintTitle: 'DO MOLDE À COSTURA FINAL',
  blueprintSubtitle:
    'Acompanhe na rolagem o traçado de medidas, corte e costura que dão origem a cada camisa sob medida.',
  steps: [
    {
      id: 'atendimento',
      label: 'Atendimento',
      detail: 'Agendamos um horário presencial para tirar suas medidas e escolher tecidos.',
      caption: 'Acervo de tecidos e atendimento presencial',
      image: {
        src: processoTecidosImg,
        alt: 'Prateleiras de rolos de tecidos para camisas sob medida na Geomar Alfaiataria',
        width: 840,
        height: 1120,
      },
    },
    {
      id: 'prazo',
      label: 'Prazo',
      detail: 'Produção e entrega em até 20 dias úteis.',
      caption: 'Modelagem artesanal em papel kraft sobre o tecido',
      image: {
        src: processoMoldesImg,
        alt: 'Moldes de papel kraft com peso de alfaiataria posicionados sobre tecido escuro',
        width: 738,
        height: 1135,
      },
    },
    {
      id: 'valores',
      label: 'Valores',
      detail:
        'Como cada camisa é única e feita exclusivamente para o seu corpo, o valor varia de acordo com o tecido escolhido. Camisas sob medida a partir de R$ 110,00.',
      caption: 'Acabamento e costura precisa ponto a ponto',
      image: {
        src: processoCosturaImg,
        alt: 'Máquina de costura industrial Zoje costurando tecido listrado na oficina da Geomar',
        width: 883,
        height: 1120,
      },
    },
  ] satisfies ProcessStep[],
};

export const CONTACT_CONTENT = {
  headline: 'DÊ O PRIMEIRO PASSO PARA O CAIMENTO PERFEITO',
  description:
    'Vista a confiança de uma camisa feita exclusivamente para você. Fale conosco para agendar a sua prova.',
  sectionLabel: 'CONTATO',
  ctaLabel: 'Agendar Atendimento via WhatsApp',
};

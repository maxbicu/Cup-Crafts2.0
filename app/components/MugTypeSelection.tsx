
'use client';

// Import local images (adjust paths according to your project structure)
import whiteMug from '../public/white.png';
import coloredInsideMug from '../public/colored.png';
import coloredHandleMug from '../public/colored+.png';

interface MugTypeSelectionProps {
  selectedType: string;
  onTypeSelect: (type: string) => void;
  onNext: () => void;
  onBack: () => void;
  language: string;
}

export default function MugTypeSelection({ 
  selectedType, 
  onTypeSelect, 
  onNext, 
  onBack, 
  language 
}: MugTypeSelectionProps) {
  type SupportedLanguage = 'en' | 'ru' | 'ro';

  const translations: Record<SupportedLanguage, {
    title: string;
    subtitle: string;
    types: {
      white: { name: string; desc: string; };
      colored_inside: { name: string; desc: string; };
      colored_handle: { name: string; desc: string; };
    };
    price: string;
    back: string;
    continue: string;
  }> = {
    en: {
      title: 'Choose Mug Type',
      subtitle: 'Select the perfect mug style for your design',
      types: {
        white: { name: 'Pure White', desc: 'Classic white ceramic mug' },
        colored_inside: { name: 'Colored Inside', desc: 'White outside, colored inside' },
        colored_handle: { name: 'Colored Inside & Handle', desc: 'White outside, colored inside and handle' }
      },
      price: '150 MDL',
      back: 'Back',
      continue: 'Continue'
    },
    ru: {
      title: 'Выберите Тип Кружки',
      subtitle: 'Выберите идеальный стиль кружки для вашего дизайна',
      types: {
        white: { name: 'Чисто Белая', desc: 'Классическая белая керамическая кружка' },
        colored_inside: { name: 'Цветная Внутри', desc: 'Белая снаружи, цветная внутри' },
        colored_handle: { name: 'Цветная Внутри и Ручка', desc: 'Белая снаружи, цветная внутри и ручка' }
      },
      price: '150 MDL',
      back: 'Назад',
      continue: 'Продолжить'
    },
    ro: {
      title: 'Alege Tipul de Cană',
      subtitle: 'Selectează stilul perfect pentru designul tău',
      types: {
        white: { name: 'Albă Pură', desc: 'Cană clasică din ceramică albă' },
        colored_inside: { name: 'Colorată Interior', desc: 'Albă exterior, colorată interior' },
        colored_handle: { name: 'Colorată Interior și Mâner', desc: 'Albă exterior, colorată interior și mâner' }
      },
      price: '150 MDL',
      back: 'Înapoi',
      continue: 'Continuă'
    }
  };

  const t = translations[(language as SupportedLanguage)] || translations.en;

  // Updated to use local images
  const mugTypes = [
    { 
      id: 'white', 
      image: whiteMug
    },
    { 
      id: 'colored_inside', 
      image: coloredInsideMug
    },
    { 
      id: 'colored_handle', 
      image: coloredHandleMug
    }
  ];

  return (
    <div className="text-center">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {mugTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => onTypeSelect(type.id)}
            className={`p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${
              selectedType === type.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <img 
              src={type.image.src}
              alt={t.types[type.id as keyof typeof t.types].name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {t.types[type.id as keyof typeof t.types].name}
            </h3>
            <p className="text-gray-600 text-sm mb-3">
              {t.types[type.id as keyof typeof t.types].desc}
            </p>
            <div className="text-xl font-bold text-blue-600">{t.price}</div>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          {t.back}
        </button>
        <button
          onClick={onNext}
          disabled={!selectedType}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-200 whitespace-nowrap ${
            selectedType
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl cursor-pointer'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {t.continue}
        </button>
      </div>
    </div>
  );
}
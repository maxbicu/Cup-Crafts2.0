
'use client';

interface LanguageSelectionProps {
  selectedLanguage: string;
  onLanguageSelect: (language: string) => void;
  onNext: () => void;
  translations: any;
}

export default function LanguageSelection({ 
  selectedLanguage, 
  onLanguageSelect, 
  onNext, 
  translations 
}: LanguageSelectionProps) {
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ro', name: 'Română', flag: '🇷🇴' }
  ];

  const handleNext = () => {
    if (selectedLanguage) {
      onNext();
    }
  };

  return (
    <div className="text-center">
      <div className="mb-8">
        <img 
          src="https://readdy.ai/api/search-image?query=Beautiful%20colorful%20ceramic%20mugs%20with%20custom%20designs%20on%20a%20modern%20wooden%20table%2C%20bright%20studio%20lighting%2C%20product%20photography%20style%2C%20clean%20minimalist%20background%2C%20vibrant%20colors%2C%20professional%20commercial%20photo&width=600&height=300&seq=lang-hero&orientation=landscape"
          alt="Custom Mugs"
          className="w-full h-64 object-cover rounded-xl mb-6"
        />
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Choose Your Language</h2>
        <p className="text-gray-600">Select your preferred language to continue</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => onLanguageSelect(lang.code)}
            className={`p-6 rounded-xl border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${
              selectedLanguage === lang.code
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="text-4xl mb-3">{lang.flag}</div>
            <h3 className="text-lg font-semibold text-gray-800">{lang.name}</h3>
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={!selectedLanguage}
        className={`px-8 py-3 rounded-full font-medium transition-all duration-200 whitespace-nowrap ${
          selectedLanguage
            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl cursor-pointer'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Continue
      </button>
    </div>
  );
}

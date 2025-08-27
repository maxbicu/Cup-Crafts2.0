'use client';

import { useState } from 'react';

interface OrderConfirmationProps {
  design: any;
  mugType: string;
  orderData: any;
  onOrderChange: (orderData: any) => void;
  onNext: () => void;
  onBack: () => void;
  language: string;
}

export default function OrderConfirmation({ 
  design, 
  mugType, 
  orderData, 
  onOrderChange, 
  onNext, 
  onBack, 
  language 
}: OrderConfirmationProps) {
  const [quantity, setQuantity] = useState(orderData.quantity || 1);
  const [showAddAnother, setShowAddAnother] = useState(false);

  type Language = 'en' | 'ru' | 'ro';

  interface Translation {
    title: string;
    subtitle: string;
    yourDesign: string;
    mugType: string;
    quantity: string;
    pricePerMug: string;
    totalPrice: string;
    addAnother: string;
    back: string;
    continue: string;
    types: {
      white: string;
      colored_inside: string;
      colored_handle: string;
    };
  }

  const translations: Record<Language, Translation> = {
    en: {
      title: 'Order Confirmation',
      subtitle: 'Review your design and confirm your order',
      yourDesign: 'Your Design',
      mugType: 'Mug Type',
      quantity: 'Quantity',
      pricePerMug: 'Price per mug',
      totalPrice: 'Total Price',
      addAnother: 'Add Another Mug',
      back: 'Back',
      continue: 'Continue to Checkout',
      types: {
        white: 'Pure White',
        colored_inside: 'Colored Inside',
        colored_handle: 'Colored Inside & Handle'
      }
    },
    ru: {
      title: 'Подтверждение Заказа',
      subtitle: 'Просмотрите ваш дизайн и подтвердите заказ',
      yourDesign: 'Ваш Дизайн',
      mugType: 'Тип Кружки',
      quantity: 'Количество',
      pricePerMug: 'Цена за кружку',
      totalPrice: 'Общая Стоимость',
      addAnother: 'Добавить Еще Кружку',
      back: 'Назад',
      continue: 'Перейти к Оплате',
      types: {
        white: 'Чисто Белая',
        colored_inside: 'Цветная Внутри',
        colored_handle: 'Цветная Внутри и Ручка'
      }
    },
    ro: {
      title: 'Confirmarea Comenzii',
      subtitle: 'Verifică designul și confirmă comanda',
      yourDesign: 'Designul Tău',
      mugType: 'Tipul Cănii',
      quantity: 'Cantitate',
      pricePerMug: 'Preț per cană',
      totalPrice: 'Preț Total',
      addAnother: 'Adaugă Altă Cană',
      back: 'Înapoi',
      continue: 'Continuă la Plată',
      types: {
        white: 'Albă Pură',
        colored_inside: 'Colorată Interior',
        colored_handle: 'Colorată Interior și Mâner'
      }
    }
  };

  const t = translations[(language as Language)] || translations.en;
  const pricePerMug = 150;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 50) {
      setQuantity(newQuantity);
      onOrderChange({
        ...orderData,
        quantity: newQuantity,
        totalPrice: newQuantity * pricePerMug
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Cup & Crafts</h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.title}</h2>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Левая колонка - предпросмотр дизайна */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.yourDesign}</h3>
          <div className="bg-gray-100 rounded-lg p-2 sm:p-4 lg:p-6 flex items-center justify-center overflow-hidden">
            <div 
              className="relative mx-auto bg-white rounded-lg shadow-lg max-w-full"
              style={{
                width: 'min(340px, 100%)',
                height: 'min(200px, 60vw)',
                maxWidth: '340px',
                maxHeight: '200px',
                backgroundImage: 'url(/mug-preview.png)',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center'
              }}
            >
              {/* Отображение загруженного изображения */}
              {design.image && (
                <div
                  className="absolute"
                  style={{
                    left: `${design.imagePosition?.x || 16}px`,
                    top: `${design.imagePosition?.y || 16}px`,
                    width: `${200 * (design.imageScale || 1)}px`,
                    height: `${200 * (design.imageScale || 1)}px`,
                  }}
                >
                  <img
                    src={design.image}
                    alt="Design"
                    className="w-full h-full object-contain"
                    draggable={false}
                  />
                </div>
              )}

              {/* Отображение текста */}
              {design.text && (
                <div
                  className="absolute select-none"
                  style={{
                    left: `${design.textStyle?.position?.x || 150}px`,
                    top: `${design.textStyle?.position?.y || 150}px`,
                    fontSize: window.innerWidth < 640 ? `${Math.max((design.textStyle?.fontSize || 24) * 0.7, 14)}px` : `${design.textStyle?.fontSize || 24}px`,
                    fontFamily: design.textStyle?.fontFamily || 'Arial',
                    color: design.textStyle?.color || '#000000',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                    maxWidth: window.innerWidth < 640 ? '280px' : '300px',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {design.text}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Правая колонка - детали заказа */}
        <div className="flex flex-col">
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <div className="flex justify-between">
              <span className="font-medium text-gray-700">{t.mugType}:</span>
              <span className="text-gray-900">{t.types[mugType as keyof typeof t.types]}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="font-medium text-gray-700">{t.quantity}:</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                >
                  <span className="text-lg">-</span>
                </button>
                <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
                >
                  <span className="text-lg">+</span>
                </button>
              </div>
            </div>

            <div className="flex justify-between">
              <span className="font-medium text-gray-700">{t.pricePerMug}:</span>
              <span className="text-gray-900">MDL {pricePerMug}.00</span>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>{t.totalPrice}:</span>
                <span className="text-blue-600">MDL {quantity * pricePerMug}.00</span>
              </div>
            </div>

            <button
              onClick={() => setShowAddAnother(!showAddAnother)}
              className="w-full mt-4 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors"
            >
              <span className="inline-flex items-center">
                <span className="mr-2">+</span>
                {t.addAnother}
              </span>
            </button>

            {showAddAnother && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 mb-2">
                  {language === 'ru' 
                    ? 'Хотите добавить еще одну кружку с другим дизайном? Сначала завершите этот заказ, затем создайте новый дизайн!'
                    : language === 'ro'
                      ? 'Doriți să adăugați o altă cană cu un design diferit? Completați mai întâi această comandă, apoi începeți un design nou!'
                      : 'Want to add another mug with a different design? Complete this order first, then start a new design!'}
                </p>
                <button
                  onClick={() => setShowAddAnother(false)}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  {language === 'ru' ? 'Понятно!' : language === 'ro' ? 'Am înțeles!' : 'Got it!'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          {t.back}
        </button>
        <button
          onClick={onNext}
          className="px-8 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          {t.continue}
        </button>
      </div>
    </div>
  );
}
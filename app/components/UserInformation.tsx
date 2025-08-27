'use client';

import { useState } from 'react';

interface UserInformationProps {
  userInfo: any;
  onUserInfoChange: (userInfo: any) => void;
  onNext: () => void;
  onBack: () => void;
  language: string;
}

export default function UserInformation({ 
  userInfo, 
  onUserInfoChange, 
  onNext, 
  onBack, 
  language 
}: UserInformationProps) {
  const [formData, setFormData] = useState({
    firstName: userInfo.firstName || '',
    lastName: userInfo.lastName || '',
    phone: userInfo.phone || '',
    address: userInfo.address || ''
  });

  const [errors, setErrors] = useState<Partial<Record<'firstName' | 'lastName' | 'phone' | 'address', string>>>({});

  type Language = 'en' | 'ru' | 'ro';

  interface Translation {
    title: string;
    subtitle: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    required: string;
    back: string;
    continue: string;
  }

  const translations: Record<Language, Translation> = {
    en: {
      title: 'Customer Information',
      subtitle: 'Please provide your details',
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone Number',
      address: 'Address',
      required: 'This field is required',
      back: 'Back',
      continue: 'Continue to Payment'
    },
    ru: {
      title: 'Информация о Клиенте',
      subtitle: 'Пожалуйста, укажите ваши данные',
      firstName: 'Имя',
      lastName: 'Фамилия',
      phone: 'Номер Телефона',
      address: 'Адрес',
      required: 'Это поле обязательно',
      back: 'Назад',
      continue: 'Перейти к Оплате'
    },
    ro: {
      title: 'Informații Client',
      subtitle: 'Te rugăm să furnizezi detaliile',
      firstName: 'Prenume',
      lastName: 'Nume',
      phone: 'Număr de Telefon',
      address: 'Adresă',
      required: 'Acest câmp este obligatoriu',
      back: 'Înapoi',
      continue: 'Continuă la Plată'
    }
  };

  const t: Translation = translations[language as Language] || translations.en;

  type FieldName = 'firstName' | 'lastName' | 'phone' | 'address';
  type Errors = Partial<Record<FieldName, string>>;

  const handleInputChange = (field: FieldName, value: string) => {
    const newFormData = { ...formData, [field]: value };
    setFormData(newFormData);
    onUserInfoChange(newFormData);

    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (!formData.firstName.trim()) newErrors.firstName = t.required;
    if (!formData.lastName.trim()) newErrors.lastName = t.required;
    if (!formData.phone.trim()) newErrors.phone = t.required;
    if (!formData.address.trim()) newErrors.address = t.required;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <form id="user-info-form" className="max-w-xl mx-auto">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.firstName} *
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.firstName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.lastName} *
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.lastName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.phone} *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.phone ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.address} *
            </label>
            <textarea
              name="address"
              rows={3}
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                errors.address ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.address && (
              <p className="text-red-500 text-sm mt-1">{errors.address}</p>
            )}
          </div>
        </div>
      </form>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
        >
          {t.back}
        </button>
        <button
          onClick={handleNext}
          className="px-8 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer whitespace-nowrap"
        >
          {t.continue}
        </button>
      </div>
    </div>
  );
}

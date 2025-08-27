'use client';

import { useEffect, useState } from 'react';

interface OrderCompleteProps {
  orderData: any;
  userInfo: any;
  language: string;
  onNewOrder: () => void;
  design: any;
  mugType: string;
}

export default function OrderComplete({
  orderData,
  userInfo,
  language,
  onNewOrder,
  design,
  mugType
}: OrderCompleteProps) {
  const [orderNumber, setOrderNumber] = useState("");
  const [safeOrderData, setSafeOrderData] = useState({
    productName: "Custom Mug",
    quantity: 1,
    totalPrice: 150
  });
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [designImage, setDesignImage] = useState<string | null>(null);

  type Translation = {
    title: string;
    subtitle: string;
    orderNumber: string;
    thankYou: string;
    summary: string;
    product: string;
    quantity: string;
    price: string;
    shipping: string;
    total: string;
    shippingAddress: string;
    expectedDelivery: string;
    contactSupport: string;
    createNewOrder: string;
    supportEmail: string;
    mugType: string;
    emailSending: string;
    emailSent: string;
    emailError: string;
  };

  type Language = 'en' | 'ru' | 'ro';

  const translations: Record<Language, Translation> = {
    en: {
      title: 'Order Complete!',
      subtitle: 'Thank you for your purchase',
      orderNumber: 'Order Number',
      thankYou: 'Thank you for your order!',
      summary: 'Order Summary',
      product: 'Product',
      quantity: 'Quantity',
      price: 'Price',
      shipping: 'Shipping',
      total: 'Total',
      shippingAddress: 'Shipping Address',
      expectedDelivery: 'Expected Delivery',
      contactSupport: 'If you have any questions, please contact our support team at',
      createNewOrder: 'Create New Order',
      supportEmail: 'crupandcrafts@proton.me',
      mugType: 'Mug Type',
      emailSending: 'Sending confirmation email...',
      emailSent: 'Confirmation email sent!',
      emailError: 'Error sending email, but order was completed successfully.'
    },
    ru: {
      title: 'Заказ Завершен!',
      subtitle: 'Спасибо за вашу покупку',
      orderNumber: 'Номер Заказа',
      thankYou: 'Спасибо за ваш заказ!',
      summary: 'Сводка Заказа',
      product: 'Товар',
      quantity: 'Количество',
      price: 'Цена',
      shipping: 'Доставка',
      total: 'Итого',
      shippingAddress: 'Адрес Доставки',
      expectedDelivery: 'Ожидаемая Доставка',
      contactSupport: 'Если у вас есть вопросы, пожалуйста, свяжитесь с нашей службой поддержки по адресу',
      createNewOrder: 'Создать Новый Заказ',
      supportEmail: 'crupandcrafts@proton.me',
      mugType: 'Тип Кружки',
      emailSending: 'Отправка подтверждения по email...',
      emailSent: 'Письмо с подтверждением отправлено!',
      emailError: 'Ошибка отправки email, но заказ завершен успешно.'
    },
    ro: {
      title: 'Comandă Finalizată!',
      subtitle: 'Vă mulțumim pentru achiziție',
      orderNumber: 'Numărul Comenzii',
      thankYou: 'Vă mulțumim pentru comandă!',
      summary: 'Rezumatul Comenzii',
      product: 'Produs',
      quantity: 'Cantitate',
      price: 'Preț',
      shipping: 'Livrare',
      total: 'Total',
      shippingAddress: 'Adresa de Livrare',
      expectedDelivery: 'Livrare Estimată',
      contactSupport: 'Dacă aveți întrebări, vă rugăm să contactați echipa noastră de suport la',
      createNewOrder: 'Creați o Comandă Nouă',
      supportEmail: 'crupandcrafts@proton.me',
      mugType: 'Tipul Cănii',
      emailSending: 'Se trimite email de confirmare...',
      emailSent: 'Email de confirmare trimis!',
      emailError: 'Eroare la trimiterea email-ului, dar comanda a fost finalizată cu succes.'
    }
  };

  const t: Translation = translations[language as Language] || translations.en;

  // Function to capture the final design as an image
  const captureDesignImage = async (): Promise<string | null> => {
    try {
      // Create a canvas element to render the final design
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      if (!ctx) return null;

      // Set canvas dimensions
      canvas.width = 340;
      canvas.height = 200;

      // Draw white background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw the mug background
      const mugImg = new Image();
      mugImg.src = '/mug-preview.png';

      await new Promise((resolve) => {
        mugImg.onload = resolve;
      });

      ctx.drawImage(mugImg, 0, 0, canvas.width, canvas.height);

      // Draw the uploaded image if exists
      if (design.image) {
        const img = new Image();
        img.src = design.image;

        await new Promise((resolve) => {
          img.onload = resolve;
        });

        const x = design.imagePosition?.x || 16;
        const y = design.imagePosition?.y || 16;
        const width = 200 * (design.imageScale || 1);
        const height = 200 * (design.imageScale || 1);

        ctx.drawImage(img, x, y, width, height);
      }

      // Draw the text if exists
      if (design.text) {
        ctx.font = `${design.textStyle?.fontSize || 24}px ${design.textStyle?.fontFamily || 'Arial'}`;
        ctx.fillStyle = design.textStyle?.color || '#000000';
        ctx.textBaseline = 'top';

        const x = design.textStyle?.position?.x || 150;
        const y = design.textStyle?.position?.y || 150;

        ctx.fillText(design.text, x, y);
      }

      // Return the data URL
      return canvas.toDataURL('image/png');
    } catch (error) {
      console.error('Error capturing design image:', error);
      return null;
    }
  };

  // Function to send email using a simple fetch to FormSubmit
  const sendOrderEmail = async (orderNumber: string, designImage: string | null) => {
    setEmailStatus('sending');
    try {
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 2);

      // Create form data for FormSubmit
      const formData = new FormData();

      // Add essential order information
      formData.append('_subject', `New Order: ${orderNumber} - ${userInfo.firstName} ${userInfo.lastName}`);
      formData.append('Order Number', orderNumber);
      formData.append('Customer Name', `${userInfo.firstName} ${userInfo.lastName}`);
      formData.append('Phone', userInfo.phone);
      formData.append('Address', userInfo.address);
      formData.append('Total', (safeOrderData.totalPrice + 50).toFixed(2));
      formData.append('Currency', 'MDL');

      // Add design image if available
      if (designImage) {
        try {
          // Convert data URL to blob
          const response = await fetch(designImage);
          const blob = await response.blob();
          
          // Create a proper file from the blob
          const file = new File([blob], `design_${orderNumber}.png`, { type: 'image/png' });
          formData.append('_attachment', file);
        } catch (imageError) {
          console.error('Error attaching design image:', imageError);
          // If attachment fails, include the design details in text format
          formData.append('Design Details', `
Text: ${design.text || 'No text'}
Font Size: ${design.textStyle?.fontSize || 'N/A'}
Font Family: ${design.textStyle?.fontFamily || 'N/A'}
Text Color: ${design.textStyle?.color || 'N/A'}
Has Image: ${design.image ? 'Yes' : 'No'}
Image Scale: ${design.imageScale || 'N/A'}
          `);
        }
      } else {
        // If no design image, include design details in text format
        formData.append('Design Details', `
Text: ${design.text || 'No text'}
Font Size: ${design.textStyle?.fontSize || 'N/A'}
Font Family: ${design.textStyle?.fontFamily || 'N/A'}
Text Color: ${design.textStyle?.color || 'N/A'}
Has Image: ${design.image ? 'Yes' : 'No'}
Image Scale: ${design.imageScale || 'N/A'}
        `);
      }

      // Use FormSubmit (free service) - no registration required
      const response = await fetch('https://formsubmit.co/ajax/crupandcrafts@proton.me', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setEmailStatus('sent');
        console.log("Order email sent successfully via FormSubmit!");
      } else {
        throw new Error('FormSubmit request failed');
      }
    } catch (error) {
      setEmailStatus('error');
      console.error("Error sending order email:", error);

      // Fallback: Try to open email client with pre-filled data
      try {
        const subject = `New Order: ${orderNumber} - ${userInfo.firstName} ${userInfo.lastName}`;
        const body = `
Order Number: ${orderNumber}
Customer: ${userInfo.firstName} ${userInfo.lastName}
Phone: ${userInfo.phone}
Address: ${userInfo.address}
Total: ${safeOrderData.totalPrice + 50} MDL

Design preview attached.
        `.trim();

        window.open(`mailto:crupandcrafts@proton.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
      } catch (fallbackError) {
        console.error("Fallback email method also failed:", fallbackError);
      }
    }
  };

  useEffect(() => {
    if (orderData) {
      setSafeOrderData({
        productName: orderData.productName || "Custom Mug",
        quantity: orderData.quantity || 1,
        totalPrice: orderData.totalPrice || 150
      });
    }

    const generatedOrderNumber = "CCS" + Date.now().toString().slice(-6);
    setOrderNumber(generatedOrderNumber);

    // Capture design image and send email
    const captureAndSend = async () => {
      const designImage = await captureDesignImage();
      setDesignImage(designImage);
      sendOrderEmail(generatedOrderNumber, designImage);
    };

    captureAndSend();
  }, [orderData, design, mugType, userInfo, language]);

  const totalPrice = safeOrderData.totalPrice + 50;

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 2);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden w-full max-w-4xl">
        <div className="bg-green-600 py-6 px-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
              <i className="ri-checkbox-circle-fill text-4xl text-white"></i>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t.title}</h1>
          <p className="text-green-100">{t.subtitle}</p>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <p className="text-lg text-gray-700 mb-2">
              {t.orderNumber}: <span className="font-semibold text-green-600">{orderNumber}</span>
            </p>
            <p className="text-gray-600">{t.thankYou}</p>

            {/* Email status indicator */}
            {emailStatus === 'sending' && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-center text-blue-600">
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  {t.emailSending}
                </div>
              </div>
            )}
            {emailStatus === 'sent' && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <div className="flex items-center justify-center text-green-600">
                  <i className="ri-checkbox-circle-line mr-2"></i>
                  {t.emailSent}
                </div>
              </div>
            )}
            {emailStatus === 'error' && (
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-center text-yellow-600">
                  <i className="ri-error-warning-line mr-2"></i>
                  {t.emailError}
                </div>
                <p className="text-sm mt-2">
                  {language === 'ru'
                    ? 'Письмо будет открыто в вашем почтовом клиенте'
                    : language === 'ro'
                      ? 'E-mailul se va deschide în clientul dvs. de e-mail'
                      : 'Email client will open for manual sending'}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.summary}</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>{t.product}</span>
                  <span>{safeOrderData.productName}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.mugType}</span>
                  <span>{mugType}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.quantity}</span>
                  <span>{safeOrderData.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.price}</span>
                  <span>{safeOrderData.totalPrice}.00 MDL</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.shipping}</span>
                  <span>50.00 MDL</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-bold">
                    <span>{t.total}</span>
                    <span className="text-green-600">MDL {totalPrice}.00</span>
                  </div>
                </div>
              </div>


            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.shippingAddress}</h3>
              <p className="text-gray-700">
                {userInfo?.firstName} {userInfo?.lastName}<br />
                {userInfo?.address}<br />
                {userInfo?.phone && (
                  <>
                    Phone: {userInfo.phone}<br />
                  </>
                )}
              </p>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-800 mb-2">{t.expectedDelivery}</h4>
                <p className="text-green-600 font-semibold">
                  {deliveryDate.toLocaleDateString(language, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-600 mb-8">
            <p>
              {t.contactSupport}{' '}
              <a href={`mailto:${t.supportEmail}`} className="text-blue-600 hover:underline">
                {t.supportEmail}
              </a>
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={onNewOrder}
              className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors inline-flex items-center"
            >
              <i className="ri-add-circle-line mr-2"></i>
              {t.createNewOrder}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
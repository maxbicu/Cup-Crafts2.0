'use client';

import { useState, useEffect } from 'react';

interface PaymentWindowProps {
  orderData: any;
  userInfo: any;
  onNext: () => void;
  onBack: () => void;
  language: string;
}

export default function PaymentWindow({ 
  orderData, 
  userInfo, 
  onNext, 
  onBack, 
  language 
}: PaymentWindowProps) {
  const [processing, setProcessing] = useState(false);
  const [googlePayReady, setGooglePayReady] = useState(false);

  type Translation = {
    title: string;
    subtitle: string;
    orderSummary: string;
    paymentMethod: string;
    googlePay: string;
    total: string;
    processing: string;
    completeOrder: string;
    back: string;
    googlePayNotAvailable: string;
  };

  type Language = 'en' | 'ru' | 'ro';

  const translations: Record<Language, Translation> = {
    en: {
      title: 'Payment',
      subtitle: 'Complete your order with secure payment',
      orderSummary: 'Order Summary',
      paymentMethod: 'Payment Method',
      googlePay: 'Google Pay',
      total: 'Total',
      processing: 'Processing Payment...',
      completeOrder: 'Complete Order',
      back: 'Back',
      googlePayNotAvailable: 'Google Pay is not available in your browser'
    },
    ru: {
      title: 'Оплата',
      subtitle: 'Завершите заказ с безопасной оплатой',
      orderSummary: 'Сводка Заказа',
      paymentMethod: 'Способ Оплаты',
      googlePay: 'Google Pay',
      total: 'Итого',
      processing: 'Обработка Платежа...',
      completeOrder: 'Завершить Заказ',
      back: 'Назад',
      googlePayNotAvailable: 'Google Pay недоступен в вашем браузере'
    },
    ro: {
      title: 'Plată',
      subtitle: 'Finalizează comanda cu plata securizată',
      orderSummary: 'Rezumatul Comenzii',
      paymentMethod: 'Metoda de Plată',
      googlePay: 'Google Pay',
      total: 'Total',
      processing: 'Se Procesează Plata...',
      completeOrder: 'Finalizează Comanda',
      back: 'Înapoi',
      googlePayNotAvailable: 'Google Pay nu este disponibil în browser-ul dvs.'
    }
  };

  const t: Translation = translations[language as Language] || translations.en;

  // Check if Google Pay is available
  const isGooglePayAvailable = () => {
    return window.PaymentRequest && 
      window.PaymentRequest.prototype.canMakePayment && 
      new PaymentRequest(
        [{ supportedMethods: "https://google.com/pay" }],
        { total: { label: "Total", amount: { currency: "MDL", value: (orderData.totalPrice + 50).toString() } } }
      ).canMakePayment();
  };

  // Initialize Google Pay
  const initGooglePay = async () => {
    try {
      const available = await isGooglePayAvailable();
      setGooglePayReady(available);
    } catch (error) {
      console.error('Error checking Google Pay availability:', error);
      setGooglePayReady(false);
    }
  };

  // Process payment with Google Pay
  const processGooglePay = async () => {
    setProcessing(true);
    
    try {
      const methodData = [{
        supportedMethods: 'https://google.com/pay',
        data: {
          environment: 'TEST',
          apiVersion: 2,
          apiVersionMinor: 0,
          merchantInfo: {
            merchantId: 'BCR2DN6TZ3KGYN2W',
            merchantName: 'Cup&Crafts'
          },
          allowedPaymentMethods: [{
            type: 'CARD',
            parameters: {
              allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
              allowedCardNetworks: ['MASTERCARD', 'VISA']
            },
            tokenizationSpecification: {
              type: 'PAYMENT_GATEWAY',
              parameters: {
                gateway: 'example',
                gatewayMerchantId: 'BCR2DN6TZ3KGYN2W'
              }
            }
          }]
        }
      }];

      const details = {
        total: {
          label: 'Total',
          amount: {
            currency: 'MDL',
            value: (orderData.totalPrice + 50).toString()
          }
        }
      };

      const request = new PaymentRequest(methodData, details);
      
      const canMakePayment = await request.canMakePayment();
      if (!canMakePayment) {
        throw new Error('Google Pay is not available');
      }

      const paymentResponse = await request.show();
      
      console.log('Payment response:', paymentResponse);
      
      setTimeout(() => {
        paymentResponse.complete('success');
        setProcessing(false);
        onNext();
      }, 2000);
      
    } catch (error) {
      console.error('Google Pay error:', error);
      setProcessing(false);
      alert('Payment failed. Please try again.');
    }
  };

  useEffect(() => {
    initGooglePay();
  }, []);

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.orderSummary}</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Custom Mug × {orderData.quantity}</span>
                <span>{orderData.totalPrice}.00 MDL</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>50.00 MDL</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>{t.total}</span>
                  <span className="text-blue-600">MDL {orderData.totalPrice + 50}.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Shipping to:</h3>
            <p className="text-gray-700">
              {userInfo.firstName} {userInfo.lastName}<br />
              {userInfo.address}<br />
              {userInfo.city}, {userInfo.postalCode}<br />
              {userInfo.country}
            </p>
          </div>
        </div>

        <div>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.paymentMethod}</h3>
            <div className="space-y-3">
              <button
                onClick={processGooglePay}
                disabled={!googlePayReady || processing}
                className={`w-full flex items-center justify-center p-4 rounded-lg border transition-colors ${
                  googlePayReady && !processing
                    ? 'bg-white border-gray-300 hover:border-blue-500 cursor-pointer'
                    : 'bg-gray-100 border-gray-200 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center">
                  <img 
                    src="https://www.gstatic.com/instantbuy/svg/dark_gpay.svg" 
                    alt="Google Pay" 
                    className="h-8"
                  />
                  <span className="ml-3">{t.googlePay}</span>
                </div>
              </button>
              {!googlePayReady && (
                <p className="text-red-500 text-sm mt-2">{t.googlePayNotAvailable}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          disabled={processing}
          className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
        >
          {t.back}
        </button>
        <button
          onClick={processGooglePay}
          disabled={!googlePayReady || processing}
          className="px-8 py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer whitespace-nowrap disabled:opacity-50"
        >
          {processing ? (
            <>
              <i className="ri-loader-4-line animate-spin mr-2 w-4 h-4 inline-flex items-center justify-center"></i>
              {t.processing}
            </>
          ) : (
            <>
              <i className="ri-secure-payment-line mr-2 w-4 h-4 inline-flex items-center justify-center"></i>
              {t.completeOrder}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

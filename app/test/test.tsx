'use client';

import OrderComplete from '../app/components/OrderComplete';

export default function TestPage() {
  return (
    <div className="p-8">
      <OrderComplete 
        language="ru"
        onStartOver={() => alert('Назад')}
      />
    </div>
  );
}
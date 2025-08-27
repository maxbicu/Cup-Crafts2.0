'use client';

import { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import Head from 'next/head';

interface DesignEditorProps {
  design: any;
  onDesignChange: (design: any) => void;
  mugType: string;
  onNext: () => void;
  onBack: () => void;
  language: string;
}

export default function DesignEditor({
  design,
  onDesignChange,
  mugType,
  onNext,
  onBack,
  language
}: DesignEditorProps) {
  const [activeTab, setActiveTab] = useState('text');
  const [textContent, setTextContent] = useState(design.text || '');
  const [fontSize, setFontSize] = useState(24);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [textColor, setTextColor] = useState('#000000');
  const [imageScale, setImageScale] = useState(design.imageScale || 1);
  const [textPosition, setTextPosition] = useState(design.textStyle?.position || { x: 150, y: 150 });
  const [imagePosition, setImagePosition] = useState(design.imagePosition || { x: 16, y: 16 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragTarget, setDragTarget] = useState('');
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const fonts = [
    { name: 'Arial', category: 'Sans-serif' },
    { name: 'Helvetica', category: 'Sans-serif' },
    { name: 'Times New Roman', category: 'Serif' },
    { name: 'Georgia', category: 'Serif' },
    { name: 'Courier New', category: 'Monospace' },
    { name: 'Verdana', category: 'Sans-serif' },
    { name: 'Impact', category: 'Sans-serif' },
    { name: 'Comic Sans MS', category: 'Handwriting' },
    { name: 'Roboto', category: 'Sans-serif', google: true },
    { name: 'Open Sans', category: 'Sans-serif', google: true },
    { name: 'Montserrat', category: 'Sans-serif', google: true },
    { name: 'Playfair Display', category: 'Serif', google: true },
    { name: 'Lora', category: 'Serif', google: true },
    { name: 'Pacifico', category: 'Handwriting', google: true },
    { name: 'Dancing Script', category: 'Handwriting', google: true },
    { name: 'Caveat', category: 'Handwriting', google: true }
  ];

  type LanguageKey = 'en' | 'ru' | 'ro';

  interface Translation {
    title: string;
    subtitle: string;
    tabs: { text: string; image: string };
    textPlaceholder: string;
    fontFamily: string;
    fontSize: string;
    textColor: string;
    uploadImage: string;
    preview: string;
    back: string;
    continue: string;
    imageScale: string;
    dragHint: string;
    generatingPreview: string;
  }

  const translations: Record<LanguageKey, Translation> = {
    en: {
      title: 'Design Your Mug',
      subtitle: 'Add text or upload an image to create your perfect design',
      tabs: { text: 'Add Text', image: 'Upload Image' },
      textPlaceholder: 'Enter your text here...',
      fontFamily: 'Font Family',
      fontSize: 'Font Size',
      textColor: 'Text Color',
      uploadImage: 'Upload Image',
      preview: 'Preview',
      back: 'Back',
      continue: 'Continue',
      imageScale: 'Image Scale',
      dragHint: 'Drag text or image to reposition',
      generatingPreview: 'Generating preview...',
    },
    ru: {
      title: 'Создайте Дизайн Кружки',
      subtitle: 'Добавьте текст или загрузите изображение для создания идеального дизайна',
      tabs: { text: 'Добавить Текст', image: 'Загрузить Изображение' },
      textPlaceholder: 'Введите ваш текст здесь...',
      fontFamily: 'Шрифт',
      fontSize: 'Размер Шрифта',
      textColor: 'Цвет Текста',
      uploadImage: 'Загрузить Изображение',
      preview: 'Предварительный Просмотр',
      back: 'Назад',
      continue: 'Продолжить',
      imageScale: 'Масштаб изображения',
      dragHint: 'Перетащите текст или изображение для перемещения',
      generatingPreview: 'Создание превью...',
    },
    ro: {
      title: 'Creează Designul Cănii',
      subtitle: 'Adaugă text sau încarcă o imagine pentru a crea designul perfect',
      tabs: { text: 'Adaugă Text', image: 'Încarcă Imagine' },
      textPlaceholder: 'Introdu textul aici...',
      fontFamily: 'Familie Font',
      fontSize: 'Dimensiune Font',
      textColor: 'Culoare Text',
      uploadImage: 'Încarcă Imagine',
      preview: 'Previzualizare',
      back: 'Înapoi',
      continue: 'Continuă',
      imageScale: 'Scara imaginii',
      dragHint: 'Trageți textul sau imaginea pentru a reposiționa',
      generatingPreview: 'Se generează previzualizarea...',
    }
  };

  const t: Translation = translations[language as LanguageKey] || translations.en;

  const handleTextChange = (text: string) => {
    setTextContent(text);
    onDesignChange({
      ...design,
      text,
      textStyle: { fontSize, fontFamily, color: textColor, position: textPosition }
    });
  };

  const handleStyleChange = (
    property: 'fontSize' | 'fontFamily' | 'color' | 'position',
    value: any
  ) => {
    const newStyle = { fontSize, fontFamily, color: textColor, position: textPosition };

    if (property === 'fontSize') {
      newStyle.fontSize = value;
      setFontSize(value);
    }
    if (property === 'fontFamily') {
      newStyle.fontFamily = value;
      setFontFamily(value);
    }
    if (property === 'color') {
      newStyle.color = value;
      setTextColor(value);
    }
    if (property === 'position') {
      newStyle.position = value;
      setTextPosition(value);
    }

    onDesignChange({
      ...design,
      textStyle: newStyle
    });
  };

  const handleImageUpload = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        onDesignChange({
          ...design,
          image: e.target?.result,
          imagePosition: imagePosition,
          imageScale: imageScale,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMouseDown = (e: any, target: string) => {
    if (isResizing) return;
    setIsDragging(true);
    setDragTarget(target);
  };

  const handleMouseMove = (e: any) => {
    if (isDragging) {
      const rect = e.currentTarget.getBoundingClientRect();
      const newPosition = {
        x: e.clientX - rect.left - 50,
        y: e.clientY - rect.top - 20
      };

      if (dragTarget === 'text') {
        setTextPosition(newPosition);
        handleStyleChange('position', newPosition);
      } else if (dragTarget === 'image') {
        setImagePosition(newPosition);
        onDesignChange({
          ...design,
          imagePosition: newPosition,
          imageScale,
        });
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragTarget('');
  };

  const [isResizing, setIsResizing] = useState(false);
  const resizeStartX = useRef(0);
  const resizeStartScale = useRef(imageScale);

  const handleResizeMouseMove = (e: any) => {
    if (isResizing) {
      const deltaX = e.clientX - resizeStartX.current;
      let newScale = resizeStartScale.current + deltaX / 200;
      if (newScale < 0.1) newScale = 0.1;
      if (newScale > 3) newScale = 3;
      setImageScale(newScale);
      onDesignChange({
        ...design,
        imageScale: newScale,
        imagePosition,
      });
    }
  };

  const handleResizeMouseUp = () => {
    if (isResizing) {
      setIsResizing(false);
    }
  };

  const capturePreview = async (): Promise<string | null> => {
    if (!previewRef.current) return null;
    try {
      return await toPng(previewRef.current);
    } catch (error) {
      console.error('Error generating preview:', error);
      return null;
    }
  };

  const handleNext = async () => {
    setIsGeneratingPreview(true);
    try {
      const previewImage = await capturePreview();
      const finalDesign = {
        ...design,
        previewImage,
        mugType,
        timestamp: new Date().toISOString(),
        designData: {
          textContent,
          fontSize,
          fontFamily,
          textColor,
          textPosition,
          imageScale,
          imagePosition
        },
        text: textContent,
        textStyle: {
          fontSize,
          fontFamily,
          color: textColor,
          position: textPosition
        },
        imageScale,
        imagePosition
      };

      onDesignChange(finalDesign);
      onNext();
    } catch (error) {
      console.error('Error saving design:', error);
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  return (
    <>
      <Head>
        <link href="https://fonts.googleapis.com/css2?family=Roboto&family=Open+Sans&family=Montserrat&family=Playfair+Display&family=Lora&family=Pacifico&family=Dancing+Script&family=Caveat&display=swap" rel="stylesheet" />
      </Head>

      <div>
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{t.title}</h2>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-8">
          <div className="order-2 xl:order-1">
            <div className="flex mb-4 lg:mb-6">
              <button
                onClick={() => setActiveTab('text')}
                className={`flex-1 px-3 py-2 lg:px-4 rounded-l-lg font-medium text-sm lg:text-base transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'text'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {t.tabs.text}
              </button>
              <button
                onClick={() => setActiveTab('image')}
                className={`flex-1 px-3 py-2 lg:px-4 rounded-r-lg font-medium text-sm lg:text-base transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'image'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {t.tabs.image}
              </button>
            </div>

            {activeTab === 'text' && (
              <div className="space-y-4">
                <div>
                  <textarea
                    value={textContent}
                    onChange={(e) => handleTextChange(e.target.value)}
                    placeholder={t.textPlaceholder}
                    className="w-full p-3 border border-gray-300 rounded-lg resize-none h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    maxLength={500}
                  />
                  <div className="text-right text-sm text-gray-500 mt-1">
                    {textContent.length}/500
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.fontFamily}
                    </label>
                    <select
                      value={fontFamily}
                      onChange={(e) => handleStyleChange('fontFamily', e.target.value)}
                      className="w-full p-3 lg:p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base"
                      style={{ fontFamily: fontFamily }}
                    >
                      {Object.entries(
                        fonts.reduce((groups: Record<string, typeof fonts[number][]>, font) => {
                          if (!groups[font.category]) {
                            groups[font.category] = [];
                          }
                          groups[font.category].push(font);
                          return groups;
                        }, {} as Record<string, typeof fonts[number][]>)
                      ).map(([category, fontsArr]: [string, typeof fonts[number][]]) => (
                        <optgroup key={category} label={category}>
                          {fontsArr.map((font) => (
                            <option
                              key={font.name}
                              value={font.name}
                              style={{ fontFamily: font.name }}
                            >
                              {font.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t.fontSize}
                    </label>
                    <input
                      type="range"
                      min="12"
                      max="48"
                      value={fontSize}
                      onChange={(e) => handleStyleChange('fontSize', parseInt(e.target.value))}
                      className="w-full h-6 lg:h-auto"
                    />
                    <div className="text-center text-sm text-gray-600">{fontSize}px</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.textColor}
                  </label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => handleStyleChange('color', e.target.value)}
                    className="w-16 h-10 border border-gray-300 rounded cursor-pointer"
                  />
                </div>
              </div>
            )}

            {activeTab === 'image' && (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                >
                  <div className="text-center">
                    <i className="ri-upload-cloud-line text-4xl text-gray-400 mb-4 w-12 h-12 flex items-center justify-center mx-auto"></i>
                    <p className="text-gray-600">{t.uploadImage}</p>
                  </div>
                </button>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.imageScale}
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="3"
                    step="0.1"
                    value={imageScale}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setImageScale(val);
                      onDesignChange({
                        ...design,
                        imageScale: val,
                        imagePosition,
                      });
                    }}
                    className="w-full h-6 lg:h-auto"
                    disabled={isResizing}
                  />
                  <div className="text-center text-sm text-gray-600">
                    {Math.round(imageScale * 100)}%
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="order-1 xl:order-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.preview}</h3>
            <div className="relative bg-gray-100 rounded-lg p-2 sm:p-4 lg:p-8 min-h-64 lg:min-h-96 overflow-hidden">
              <div
                ref={previewRef}
                className="relative mx-auto bg-white rounded-lg shadow-lg max-w-full"
                style={{
                  width: 'min(340px, 100%)',
                  height: 'min(200px, 60vw)',
                  maxWidth: '340px',
                  maxHeight: '200px',
                  backgroundImage: 'url(/mug-preview.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  userSelect: isDragging || isResizing ? 'none' : 'auto',
                  cursor: isDragging ? 'grabbing' : 'default'
                }}
                onMouseMove={(e) => {
                  handleMouseMove(e);
                  handleResizeMouseMove(e);
                }}
                onTouchMove={(e) => {
                  e.preventDefault();
                  const touch = e.touches[0];
                  const mouseEvent = {
                    ...touch,
                    clientX: touch.clientX,
                    clientY: touch.clientY,
                    currentTarget: e.currentTarget
                  };
                  handleMouseMove(mouseEvent);
                  handleResizeMouseMove(mouseEvent);
                }}
                onMouseUp={() => {
                  handleMouseUp();
                  handleResizeMouseUp();
                }}
                onTouchEnd={() => {
                  handleMouseUp();
                  handleResizeMouseUp();
                }}
                onMouseLeave={() => {
                  handleMouseUp();
                  handleResizeMouseUp();
                }}
              >
                {textContent && (
                  <div
                    onMouseDown={(e) => handleMouseDown(e, 'text')}
                    onTouchStart={(e) => {
                      const touch = e.touches[0];
                      const mouseEvent = {
                        ...touch,
                        clientX: touch.clientX,
                        clientY: touch.clientY,
                        currentTarget: e.currentTarget,
                        target: e.target
                      };
                      handleMouseDown(mouseEvent, 'text');
                    }}
                    style={{
                      position: 'absolute',
                      top: textPosition.y,
                      left: textPosition.x,
                      fontSize: window.innerWidth < 640 ? Math.max(fontSize * 0.7, 14) : fontSize,
                      fontFamily,
                      color: textColor,
                      cursor: 'grab',
                      userSelect: 'none',
                      whiteSpace: 'nowrap',
                      maxWidth: window.innerWidth < 640 ? '280px' : '300px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {textContent}
                  </div>
                )}

                {design.image && (
                  <div
                    className="absolute"
                    style={{
                      left: imagePosition.x,
                      top: imagePosition.y,
                      width: 200 * imageScale,
                      height: 200 * imageScale,
                      cursor: isResizing ? 'nwse-resize' : 'grab',
                      userSelect: 'none',
                    }}
                    onMouseDown={(e) => handleMouseDown(e, 'image')}
                  >
                    <img
                      src={design.image}
                      alt="Design"
                      className="object-contain w-full h-full"
                      draggable={false}
                    />
                    <div
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        setIsResizing(true);
                        resizeStartX.current = e.clientX;
                        resizeStartScale.current = imageScale;
                      }}
                      className="absolute bottom-0 right-0 w-5 h-5 bg-blue-600 cursor-nwse-resize rounded-sm"
                      style={{ userSelect: 'none' }}
                    />
                  </div>
                )}
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-500">{t.dragHint}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6 lg:mt-8">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-3 bg-gray-300 hover:bg-gray-400 rounded-lg transition text-base"
          >
            {t.back}
          </button>
          <button
            onClick={handleNext}
            disabled={isGeneratingPreview}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition disabled:opacity-70 disabled:cursor-not-allowed text-base"
          >
            {isGeneratingPreview ? t.generatingPreview : t.continue}
          </button>
        </div>
      </div>
    </>
  );
}
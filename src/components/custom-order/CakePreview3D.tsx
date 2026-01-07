import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  RotateCcw, ZoomIn, ZoomOut, Eye, Download, Share2,
  Layers, Palette, Sparkles
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface CakePreview3DProps {
  cakeType: string | null;
  size: string;
  flavor: string;
  decorations: string[];
  text: string;
  uploadedImage: string | null;
}

const CakePreview3D: React.FC<CakePreview3DProps> = ({
  cakeType,
  size,
  flavor,
  decorations,
  text,
  uploadedImage
}) => {
  const { language } = useLanguage();
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'front' | 'top' | 'side'>('front');
  const containerRef = useRef<HTMLDivElement>(null);

  const flavorColors: Record<string, string> = {
    vanilla: '#FEF3C7',
    chocolate: '#78350F',
    redvelvet: '#DC2626',
    strawberry: '#F472B6',
    lemon: '#FDE047',
    caramel: '#D97706',
  };

  const sizeScales: Record<string, number> = {
    small: 0.7,
    medium: 1,
    large: 1.3,
    xlarge: 1.5,
  };

  const decorationIcons: Record<string, string> = {
    flowers: '🌸',
    sprinkles: '✨',
    fruits: '🍓',
    chocolate_drip: '🍫',
    gold_leaf: '⭐',
    macarons: '🍪',
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 45) % 360);
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const cakeBaseColor = flavorColors[flavor] || '#FEF3C7';
  const scale = sizeScales[size] || 1;

  return (
    <Card className="border-border/50 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border/50">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            {language === 'ar' ? 'معاينة الكيك التفاعلية' : 'Interactive Cake Preview'}
          </div>
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="w-3 h-3" />
            {language === 'ar' ? 'معاينة حية' : 'Live Preview'}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {/* 3D Preview Container */}
        <div 
          ref={containerRef}
          className="relative aspect-square bg-gradient-to-b from-secondary/30 to-secondary/10 rounded-2xl overflow-hidden mb-4 flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          {/* Grid Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }} />
          </div>

          {/* Cake 3D Model Simulation */}
          <div 
            className="relative transition-all duration-500 ease-out"
            style={{ 
              transform: `rotateY(${rotation}deg) scale(${zoom * scale})`,
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Cake Stand */}
            <div 
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full bg-gradient-to-b from-gray-300 to-gray-400 shadow-lg"
              style={{ transform: 'rotateX(70deg)' }}
            />
            
            {/* Cake Base Layer */}
            <div 
              className="relative w-40 h-32 rounded-2xl shadow-2xl overflow-hidden"
              style={{ 
                background: `linear-gradient(145deg, ${cakeBaseColor}, ${cakeBaseColor}dd)`,
                boxShadow: `0 20px 40px -10px ${cakeBaseColor}80`
              }}
            >
              {/* Frosting Top */}
              <div 
                className="absolute top-0 left-0 right-0 h-8 rounded-t-2xl"
                style={{ background: `linear-gradient(to bottom, white, ${cakeBaseColor})` }}
              />
              
              {/* Cream Layers */}
              <div className="absolute left-0 right-0 top-12 h-1 bg-white/60" />
              <div className="absolute left-0 right-0 top-20 h-1 bg-white/60" />
              
              {/* Uploaded Image */}
              {uploadedImage && (
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img src={uploadedImage} alt="Custom" className="w-full h-full object-cover" />
                </div>
              )}
              
              {/* Cake Text */}
              {text && (
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <span 
                    className="text-xs font-bold px-2 py-1 rounded bg-white/80 text-primary shadow-sm"
                    style={{ textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}
                  >
                    {text.slice(0, 15)}{text.length > 15 ? '...' : ''}
                  </span>
                </div>
              )}

              {/* Chocolate Drip Effect */}
              {decorations.includes('chocolate_drip') && (
                <div className="absolute top-0 left-0 right-0 flex justify-around">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-3 bg-amber-800 rounded-b-full"
                      style={{ height: `${10 + Math.random() * 15}px` }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Decorations on Top */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-2">
              {decorations.slice(0, 4).map((dec, i) => (
                <span 
                  key={dec} 
                  className="text-2xl animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {decorationIcons[dec]}
                </span>
              ))}
            </div>

            {/* Candles for Birthday */}
            {cakeType === 'birthday' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-1 h-1 rounded-full bg-orange-400 animate-pulse shadow-lg shadow-orange-400/50" />
                    <div className="w-1.5 h-6 bg-gradient-to-b from-pink-400 to-pink-600 rounded-full" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* View Mode Indicator */}
          <div className="absolute top-4 start-4 flex gap-2">
            {(['front', 'top', 'side'] as const).map((mode) => (
              <Button
                key={mode}
                size="sm"
                variant={viewMode === mode ? "default" : "secondary"}
                onClick={() => setViewMode(mode)}
                className="text-xs h-7 px-2"
              >
                {mode === 'front' && (language === 'ar' ? 'أمامي' : 'Front')}
                {mode === 'top' && (language === 'ar' ? 'علوي' : 'Top')}
                {mode === 'side' && (language === 'ar' ? 'جانبي' : 'Side')}
              </Button>
            ))}
          </div>

          {/* Zoom Level */}
          <Badge className="absolute top-4 end-4 bg-background/80">
            {Math.round(zoom * 100)}%
          </Badge>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <Button size="icon" variant="outline" onClick={handleRotate}>
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline">
            <Download className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="outline">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Current Selections Summary */}
        <div className="space-y-3 p-4 bg-secondary/20 rounded-xl">
          <h4 className="font-medium text-sm text-foreground flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            {language === 'ar' ? 'ملخص الاختيارات' : 'Selection Summary'}
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">{language === 'ar' ? 'النوع:' : 'Type:'}</span>
              <Badge variant="secondary" className="text-xs">
                {cakeType || (language === 'ar' ? 'لم يختر' : 'Not selected')}
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">{language === 'ar' ? 'الحجم:' : 'Size:'}</span>
              <Badge variant="secondary" className="text-xs">{size}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Palette className="w-3 h-3 text-muted-foreground" />
              <span className="text-muted-foreground">{language === 'ar' ? 'النكهة:' : 'Flavor:'}</span>
              <div 
                className="w-4 h-4 rounded-full border border-border"
                style={{ backgroundColor: cakeBaseColor }}
              />
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-muted-foreground" />
              <span className="text-muted-foreground">{language === 'ar' ? 'الزينة:' : 'Decor:'}</span>
              <span className="font-medium">{decorations.length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CakePreview3D;

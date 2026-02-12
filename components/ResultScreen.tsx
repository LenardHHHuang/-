import React from 'react';
import { AnalysisResult } from '../types';
import { Button } from './Button';
import { RefreshCcw, Share2, Sparkles } from 'lucide-react';

interface ResultScreenProps {
  result: AnalysisResult | null;
  onRetry: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRetry }) => {
  const [showShareHint, setShowShareHint] = React.useState(false);

  if (!result) return null;

  const handleShare = () => {
    setShowShareHint(true);
    setTimeout(() => setShowShareHint(false), 3000);
  };

  return (
    <div className="relative">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden text-center p-0 relative z-10">
        {/* Header Color Band */}
        <div 
          className="h-32 w-full flex items-center justify-center relative overflow-hidden"
          style={{ background: result.color || '#F472B6' }}
        >
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10 flex flex-col items-center">
                <span className="text-white/90 text-sm font-medium uppercase tracking-wider mb-1">纯情指数</span>
                <span className="text-6xl font-black text-white drop-shadow-md">
                    {result.percentage}%
                </span>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
        </div>

        <div className="p-8 -mt-6 bg-white rounded-t-3xl relative">
            <div className="inline-block px-4 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 mb-4 tracking-wide">
                你的原型：{result.archetype}
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {result.title}
            </h2>

            <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mx-auto mb-6"></div>

            <p className="text-gray-600 leading-relaxed text-justify mb-8 text-sm md:text-base">
                {result.description}
            </p>

            <div className="flex flex-col gap-3">
                <Button onClick={handleShare} variant="primary" fullWidth>
                    <Share2 className="w-4 h-4" /> 邀请闺蜜测一测
                </Button>
                <Button onClick={onRetry} variant="secondary" fullWidth>
                    <RefreshCcw className="w-4 h-4" /> 再测一次
                </Button>
            </div>
        </div>
      </div>

      {/* Share Hint Overlay (WeChat Style) */}
      {showShareHint && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex flex-col items-end p-8 animate-fade-in cursor-pointer"
          onClick={() => setShowShareHint(false)}
        >
            <img 
                src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/2197.png" 
                alt="arrow" 
                className="w-16 h-16 mr-4 mb-4 transform -rotate-12 animate-bounce"
            />
            <p className="text-white text-lg font-medium mr-4">
                点击右上角<br/>分享给朋友们
            </p>
        </div>
      )}
    </div>
  );
};

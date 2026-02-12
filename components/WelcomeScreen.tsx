import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from './Button';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 text-center flex flex-col items-center">
      <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mb-6 relative">
        <Heart className="w-10 h-10 text-pink-500 fill-current animate-pulse" />
        <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-1 -right-1 animate-bounce" />
      </div>
      
      <h1 className="text-3xl font-bold text-gray-800 mb-3 tracking-tight">
        纯情纯度测试
      </h1>
      
      <p className="text-gray-600 mb-8 leading-relaxed">
        在这个复杂的世界上，你还保留着几分纯真？<br/>
        AI 心理分析，揭秘你内心的小白兔（或是小野猫）。
      </p>

      <div className="space-y-4 w-full">
        <Button onClick={onStart} fullWidth size="lg">
          开始测试
        </Button>
        <p className="text-xs text-gray-400 mt-4">
          * 仅供娱乐，请勿过于当真 *
        </p>
      </div>
    </div>
  );
};

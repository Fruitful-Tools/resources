
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ApostlesCreedSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const creedLines = [
    "我信上帝，全能的父，創造天地的主。",
    "我信耶穌基督，上帝的獨生子，我們的主；",
    "因著聖靈成孕，從童女馬利亞所生；",
    "在本丟彼拉多手下遇難，被釘在十字架上，死了，葬了；",
    "下到陰間；",
    "第三天從死裏復活；",
    "後升天，坐在無所不能的父上帝的右邊；",
    "將來要從那裏降臨，審判活人、死人。",
    "我信聖靈；",
    "一聖基督教會，聖徒相通；",
    "罪得赦免；",
    "肉身復活；",
    "並且永生。",
    "阿們。"
  ];

  const handleCrossClick = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          {/* Christian Cross with Golden Glow */}
          <div className="flex-shrink-0 transition-all duration-500 cursor-pointer relative" onClick={handleCrossClick}>
            {/* Golden glow background */}
            <div className="absolute inset-0 bg-yellow-300 rounded-full blur-lg opacity-30 animate-pulse scale-150"></div>
            
            {/* Cross container with hover effect */}
            <div className="relative w-24 h-24 hover:scale-110 transition-all duration-300 drop-shadow-lg">
              {/* Vertical beam */}
              <div className="absolute left-1/2 top-0 w-3 h-24 bg-emerald-600 transform -translate-x-1/2 rounded-sm"></div>
              {/* Horizontal beam */}
              <div className="absolute top-1/3 left-1/2 w-12 h-3 bg-emerald-600 transform -translate-x-1/2 -translate-y-1/2 rounded-sm"></div>
            </div>
          </div>
          
          {/* Bouncing Arrow with Label */}
          <div className="flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={handleCrossClick}>
            <ChevronDown 
              className={`w-6 h-6 text-emerald-600 transition-all duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
            <p className="text-sm text-emerald-600 font-medium">點擊查看我們的信仰</p>
          </div>
          
          {/* Apostle's Creed Text */}
          <div className={`w-full transition-all duration-500 overflow-hidden ${
            isExpanded ? 'opacity-100 h-auto' : 'opacity-0 h-0'
          }`}>
            <div className="text-center max-w-4xl mx-auto">
              <div className="text-emerald-800 leading-relaxed space-y-4">
                {creedLines.map((line, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ease-out ${
                      isExpanded 
                        ? 'opacity-100 transform translate-y-0' 
                        : 'opacity-0 transform translate-y-8'
                    }`}
                    style={{
                      transitionDelay: isExpanded ? `${index * 150}ms` : '0ms'
                    }}
                  >
                    <p className="text-lg md:text-xl font-medium">
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApostlesCreedSection;

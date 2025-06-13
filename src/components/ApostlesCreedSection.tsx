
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
    <section className="min-h-screen py-20 px-6 bg-gradient-to-br from-green-50 via-white to-emerald-50 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-8">
            點擊查看我們的信仰
          </h2>
          
          {/* Christian Cross with Golden Background */}
          <div className="flex justify-center mb-6">
            <button
              onClick={handleCrossClick}
              className="group relative p-8 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 hover:from-yellow-400 hover:via-yellow-500 hover:to-yellow-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
              aria-label="Display Apostles' Creed"
            >
              {/* CSS Christian Cross - Green Color */}
              <div className="relative w-12 h-12">
                {/* Vertical beam */}
                <div className="absolute left-1/2 top-0 w-1.5 h-12 bg-green-700 transform -translate-x-1/2 rounded-full"></div>
                {/* Horizontal beam */}
                <div className="absolute top-3 left-1/2 w-8 h-1.5 bg-green-700 transform -translate-x-1/2 rounded-full"></div>
              </div>
            </button>
          </div>
          
          {/* Bouncing Arrow with Label */}
          <div className="flex justify-center items-center space-x-3">
            <span className="text-green-700 font-medium text-lg">點擊查看我們的信仰</span>
            <ChevronDown 
              className={`w-8 h-8 text-green-600 transition-all duration-300 ${
                isExpanded ? 'rotate-180' : 'animate-pulse'
              }`}
              style={{
                animation: isExpanded ? 'none' : 'bounce 3s ease-in-out infinite'
              }}
            />
          </div>
        </div>
        
        {/* Apostle's Creed Text */}
        <div className={`transition-all duration-500 overflow-hidden ${
          isExpanded ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="text-center max-w-4xl mx-auto">
            <div className="text-green-800 leading-relaxed space-y-4">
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
    </section>
  );
};

export default ApostlesCreedSection;

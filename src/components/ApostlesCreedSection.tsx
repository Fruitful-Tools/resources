
import React, { useState } from 'react';
import { Cross } from 'lucide-react';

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
    <section className="py-20 px-6 bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            點擊查看我們的信仰
          </h2>
        </div>
        
        <div className="flex items-center justify-center">
          <div 
            className={`transition-all duration-700 ease-in-out ${
              isExpanded 
                ? 'transform -translate-x-8 md:-translate-x-16' 
                : 'transform translate-x-0'
            }`}
          >
            <button
              onClick={handleCrossClick}
              className="group p-6 bg-green-600 hover:bg-green-700 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
              aria-label="Display Apostles' Creed"
            >
              <Cross 
                size={48} 
                className="text-white transition-transform duration-300 group-hover:rotate-12" 
              />
            </button>
          </div>
          
          <div 
            className={`ml-8 transition-all duration-500 ${
              isExpanded 
                ? 'opacity-100 max-w-3xl' 
                : 'opacity-0 max-w-0 overflow-hidden'
            }`}
          >
            <div className="text-green-800 leading-relaxed">
              {creedLines.map((line, index) => (
                <div
                  key={index}
                  className={`mb-2 transition-all duration-500 ${
                    isExpanded 
                      ? 'opacity-100 transform translate-y-0' 
                      : 'opacity-0 transform translate-y-4'
                  }`}
                  style={{
                    transitionDelay: isExpanded ? `${index * 200}ms` : '0ms'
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

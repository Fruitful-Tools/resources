
import React from 'react';
import ToolCard from './ToolCard';

const ToolsSection = () => {
  const tools = [
    {
      icon: '🚀',
      title: 'Chabod',
      description: '專為現代教會設計的全方位管理平台，傳承數位資產，簡化行政工作。',
      buttonText: '造訪 Chabod',
      url: 'https://chabod.fruitful-tools.com/',
      colorScheme: 'purple' as const
    },
    {
      icon: '🙏',
      title: '禱告Web App',
      description: '幫助您維持禱告習慣。',
      buttonText: '造訪禱告',
      url: 'http://prayer.fruitful-tools.com/',
      colorScheme: 'blue' as const
    },
    {
      icon: '📖',
      title: '2025讀經計畫',
      description: '結構化的讀經計畫，引導您在2025年讀完聖經，幫助您維持每日靈修習慣。',
      buttonText: '造訪讀經計畫',
      url: 'https://2025-bible-reading.fruitful-tools.com/',
      colorScheme: 'orange' as const
    },
    {
      icon: '🔗',
      title: 'QR Code/短網址產生器',
      description: '將長網址轉換為短網址，並生成QR碼，方便存取和分享。',
      buttonText: '造訪短網址產生器',
      url: 'https://link-alchemy.fruitful-tools.com/',
      colorScheme: 'red' as const
    }
  ];

  return (
    <section id="tools-section" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            我們的花園
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            每個工具都為了教會和信仰社群服務。
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <ToolCard {...tool} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;

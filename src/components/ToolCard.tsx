
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

interface ToolCardProps {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  url: string;
  colorScheme: 'purple' | 'blue' | 'orange' | 'red' | 'green' | 'teal' | 'amber' | 'indigo';
}

const ToolCard: React.FC<ToolCardProps> = ({ 
  icon, 
  title, 
  description, 
  buttonText, 
  url, 
  colorScheme 
}) => {
  const colorClasses = {
    purple: {
      bg: 'bg-linear-to-br from-purple-50 to-purple-100',
      button: 'bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
      text: 'text-purple-800'
    },
    blue: {
      bg: 'bg-linear-to-br from-blue-50 to-cyan-100',
      button: 'bg-linear-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600',
      text: 'text-blue-800'
    },
    orange: {
      bg: 'bg-linear-to-br from-orange-50 to-orange-100',
      button: 'bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
      text: 'text-orange-800'
    },
    red: {
      bg: 'bg-linear-to-br from-red-50 to-pink-100',
      button: 'bg-linear-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600',
      text: 'text-red-800'
    },
    green: {
      bg: 'bg-linear-to-br from-emerald-50 to-green-100',
      button: 'bg-linear-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700',
      text: 'text-emerald-800'
    },
    teal: {
      bg: 'bg-linear-to-br from-teal-50 to-teal-100',
      button: 'bg-linear-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700',
      text: 'text-teal-800'
    },
    amber: {
      bg: 'bg-linear-to-br from-amber-50 to-amber-100',
      button: 'bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700',
      text: 'text-amber-800'
    },
    indigo: {
      bg: 'bg-linear-to-br from-indigo-50 to-indigo-100',
      button: 'bg-linear-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700',
      text: 'text-indigo-800'
    }
  };

  const colors = colorClasses[colorScheme];

  return (
    <Card className={`${colors.bg} border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-80`}>
      <CardContent className="p-8 h-full flex flex-col">
        <div className="text-4xl mb-6">{icon}</div>
        <h3 className={`text-2xl font-bold mb-4 ${colors.text}`}>{title}</h3>
        <p className="text-gray-700 mb-8 leading-relaxed grow">{description}</p>
        <Button 
          className={`${colors.button} text-white w-full py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 mt-auto`}
          onClick={() => window.open(url, '_blank')}
        >
          {buttonText}
          <ExternalLink className="ml-2 h-5 w-5" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default ToolCard;

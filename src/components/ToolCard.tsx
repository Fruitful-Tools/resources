import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { ToolColorScheme } from '@/content/tools';

interface ToolCardProps {
  icon: string;
  title: string;
  description: string;
  buttonText: string;
  url: string;
  colorScheme: ToolColorScheme;
}

const colorClasses: Record<ToolColorScheme, { bg: string; button: string; text: string }> = {
  purple: {
    bg: 'bg-linear-to-br from-purple-50 to-purple-100',
    button:
      'bg-linear-to-r from-purple-700 to-purple-800 hover:from-purple-800 hover:to-purple-900',
    text: 'text-purple-800',
  },
  blue: {
    bg: 'bg-linear-to-br from-blue-50 to-cyan-100',
    button: 'bg-linear-to-r from-blue-700 to-cyan-700 hover:from-blue-800 hover:to-cyan-800',
    text: 'text-blue-800',
  },
  orange: {
    bg: 'bg-linear-to-br from-orange-50 to-orange-100',
    button:
      'bg-linear-to-r from-orange-700 to-orange-800 hover:from-orange-800 hover:to-orange-900',
    text: 'text-orange-800',
  },
  red: {
    bg: 'bg-linear-to-br from-red-50 to-pink-100',
    button: 'bg-linear-to-r from-red-700 to-pink-700 hover:from-red-800 hover:to-pink-800',
    text: 'text-red-800',
  },
  green: {
    bg: 'bg-linear-to-br from-emerald-50 to-green-100',
    button:
      'bg-linear-to-r from-emerald-700 to-green-800 hover:from-emerald-800 hover:to-green-900',
    text: 'text-emerald-800',
  },
  teal: {
    bg: 'bg-linear-to-br from-teal-50 to-teal-100',
    button: 'bg-linear-to-r from-teal-700 to-teal-800 hover:from-teal-800 hover:to-teal-900',
    text: 'text-teal-800',
  },
  amber: {
    bg: 'bg-linear-to-br from-amber-50 to-amber-100',
    button: 'bg-linear-to-r from-amber-700 to-amber-800 hover:from-amber-800 hover:to-amber-900',
    text: 'text-amber-800',
  },
  indigo: {
    bg: 'bg-linear-to-br from-indigo-50 to-indigo-100',
    button:
      'bg-linear-to-r from-indigo-700 to-indigo-800 hover:from-indigo-800 hover:to-indigo-900',
    text: 'text-indigo-800',
  },
};

const ToolCard = ({ icon, title, description, buttonText, url, colorScheme }: ToolCardProps) => {
  const { t } = useTranslation();
  const colors = colorClasses[colorScheme];
  const linkLabel = `${buttonText} — ${title}${t('opensInNewTab')}`;

  return (
    <Card
      className={`${colors.bg} h-80 transform border-0 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      <CardContent className="flex h-full flex-col p-8">
        <div className="mb-6 text-4xl" aria-hidden="true">
          {icon}
        </div>
        <h3 className={`mb-4 text-2xl font-bold ${colors.text}`}>{title}</h3>
        <p className="mb-8 grow leading-relaxed text-gray-700">{description}</p>
        <Button
          asChild
          className={`${colors.button} mt-auto w-full rounded-xl py-6 text-lg text-white shadow-lg transition-all duration-300 hover:shadow-xl`}
        >
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={linkLabel}>
            {buttonText}
            <ExternalLink className="ml-2 h-5 w-5" aria-hidden="true" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};

export default ToolCard;

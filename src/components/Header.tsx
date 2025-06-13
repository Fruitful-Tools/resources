
import React from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 p-6">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="text-fruitful-green font-bold text-xl">
          多果數位
        </div>
        <Button 
          variant="outline" 
          className="border-fruitful-green text-fruitful-green hover:bg-fruitful-green hover:text-white"
        >
          EN
        </Button>
      </div>
    </header>
  );
};

export default Header;

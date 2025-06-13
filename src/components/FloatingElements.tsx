
import React from 'react';

const FloatingElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large floating circles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-fruitful-green/10 rounded-full animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute top-40 right-20 w-24 h-24 bg-fruitful-green/15 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-fruitful-green/20 rounded-full animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute bottom-20 right-1/3 w-16 h-16 bg-fruitful-green/25 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      
      {/* Small floating dots */}
      <div className="absolute top-1/3 left-1/3 w-4 h-4 bg-fruitful-green/30 rounded-full animate-float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 right-1/4 w-6 h-6 bg-fruitful-green/20 rounded-full animate-float" style={{ animationDelay: '5s' }} />
      <div className="absolute bottom-1/3 left-3/4 w-3 h-3 bg-fruitful-green/40 rounded-full animate-float" style={{ animationDelay: '1.5s' }} />
      
      {/* Medium floating elements */}
      <div className="absolute top-60 right-10 w-12 h-12 bg-fruitful-green/15 rounded-full animate-float" style={{ animationDelay: '2.5s' }} />
      <div className="absolute bottom-60 left-1/2 w-8 h-8 bg-fruitful-green/25 rounded-full animate-float" style={{ animationDelay: '4.5s' }} />
    </div>
  );
};

export default FloatingElements;

import React from 'react';

const FeatureBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-green-100 text-[#01411C] text-xs sm:text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-2">
    {children}
  </div>
);

const Hero: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12 sm:py-16 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#01411C] leading-tight">
          AI Agent Mastery Course
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
          Pakistani style men AI seekho - Toqeer, Lubna aur Ahmad ke sath! 🇵🇰
        </p>
        <p className="mt-2 text-md sm:text-lg text-gray-500">
          Humari apni zuban men, asaan examples ke sath.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
          <FeatureBadge>
            <span className="text-lg">✅</span> Urdu-English Mix Content
          </FeatureBadge>
          <FeatureBadge>
            <span className="text-lg">✅</span> Real Pakistani Examples
          </FeatureBadge>
          <FeatureBadge>
            <span className="text-lg">✅</span> WhatsApp Group Support
          </FeatureBadge>
          <FeatureBadge>
            <span className="text-lg">✅</span> Free Downloadable Resources
          </FeatureBadge>
        </div>
      </div>
    </div>
  );
};

export default Hero;
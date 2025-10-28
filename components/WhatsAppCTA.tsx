import React from 'react';

const WhatsAppCTA: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-green-400 to-green-600 text-white rounded-2xl p-8 md:p-12 shadow-xl text-center">
      
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold flex items-center justify-center gap-3">
        {/* Phone Icon SVG */}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
        Join WhatsApp Group
      </h2>

      <p className="mt-4 text-md sm:text-lg text-green-100">
        Toqeer, Lubna aur Ahmad ke sath daily discussions! 💬
      </p>
      <p className="mt-1 text-md sm:text-lg text-green-100">
        Questions poocho, progress share karo, aur naye dosto se milo! 💛
      </p>

      <a
        href="https://chat.whatsapp.com/your-group-invite-link" // Placeholder link
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block bg-white text-green-600 font-bold py-3 px-8 rounded-full text-lg shadow-md transform hover:scale-105 transition-transform duration-300 ease-in-out"
      >
        <span className="flex items-center gap-2">
            {/* Heart Icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            Join WhatsApp Group Now
        </span>
      </a>

      <div className="mt-10 pt-6 border-t border-green-200/30">
        <div className="flex justify-center items-center gap-2 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <span className="font-semibold text-green-100">Group Stats:</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center sm:gap-4 text-sm sm:text-base">
            <div className="flex items-center gap-2 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0010 11v-1a4.97 4.97 0 01-2.93 4.33A6.97 6.97 0 006 16c0 .34.024.673.07 1h6.86z" />
                </svg>
                <span>247 Active Members</span>
            </div>
            <div className="hidden sm:block text-green-200/50">|</div>
            <div className="flex items-center gap-2 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
                </svg>
                <span>89 Messages Today</span>
            </div>
            <div className="hidden sm:block text-green-200/50">|</div>
            <div className="flex items-center gap-2 p-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>15 Questions Answered</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppCTA;

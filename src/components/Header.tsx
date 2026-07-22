import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 md:px-6 flex items-center justify-center shrink-0">
      {/* Centered Brand Logo */}
      <div className="flex items-center justify-center">
        <img
          src="https://i.ibb.co/JRnbQLZ7/LOGO.png"
          alt="Retrieve Logo"
          className="h-8 md:h-10 w-auto"
          referrerPolicy="no-referrer"
        />
      </div>
    </header>
  );
}


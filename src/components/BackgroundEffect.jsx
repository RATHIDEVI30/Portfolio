import React from 'react';

const BackgroundEffect = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-slate-50 dark:bg-[#0a0a0f] transition-colors duration-300" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[15%] -left-[10%] w-[45vw] h-[45vw] min-w-[280px] min-h-[280px] rounded-full bg-violet-600/8 dark:bg-violet-600/15 blur-[100px]" />
        <div className="absolute top-[45%] -right-[10%] w-[40vw] h-[40vw] min-w-[260px] min-h-[260px] rounded-full bg-teal-500/6 dark:bg-teal-500/12 blur-[100px]" />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[700px] h-[400px] bg-gradient-to-b from-violet-500/4 dark:from-violet-500/8 to-transparent blur-[80px]" />
    </div>
  );
};

export default BackgroundEffect;

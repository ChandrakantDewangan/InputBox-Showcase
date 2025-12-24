
import React from 'react';
import InputBox1 from './components/InputBox/InputBox1/InputBox1';
import InputBox2 from './components/InputBox/InputBox2/InputBox2';
import InputBox3 from './components/InputBox/InputBox3/InputBox3';
import InputBox4 from './components/InputBox/InputBox4/InputBox4';
import InputBox5 from './components/InputBox/InputBox5/InputBox5';
import InputBox6 from './components/InputBox/InputBox6/InputBox6';
import InputBox7 from './components/InputBox/InputBox7/InputBox7';
import InputBox8 from './components/InputBox/InputBox8/InputBox8';
import InputBox9 from './components/InputBox/InputBox9/InputBox9';
import InputBox10 from './components/InputBox/InputBox10/InputBox10';
import InputBox11 from './components/InputBox/InputBox11/InputBox11';
import InputBox12 from './components/InputBox/InputBox12/InputBox12';
import InputBox13 from './components/InputBox/InputBox13/InputBox13';
import InputBox14 from './components/InputBox/InputBox14/InputBox14';

const App: React.FC = () => {
  return (
    <div className="min-h-screen p-8 bg-grayScale-1 flex flex-col items-center">
      <header className="text-center max-w-2xl mb-16">
        <h1 className="text-4xl font-bold text-brand-11 mb-2">InputBox Design Library</h1>
        <p className="text-grayScale-7">A comprehensive collection of 14 high-quality input components with unified functionality and diverse aesthetics.</p>
      </header>

      <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 pb-32">
        <DesignCard title="1. Classic Clean" Component={InputBox1} />
        <DesignCard title="2. Modern Pill" Component={InputBox2} />
        <DesignCard title="3. Elevated Float" Component={InputBox3} />
        <DesignCard title="4. Glassmorphic Dark" darkBg Component={InputBox4} />
        <DesignCard title="5. Slate Commander" Component={InputBox5} />
        <DesignCard title="6. Neumorphic Soft" Component={InputBox6} />
        <DesignCard title="7. Gradient Frame" Component={InputBox7} />
        <DesignCard title="8. Industrial Block" Component={InputBox8} />
        <DesignCard title="9. Minimal Underline" Component={InputBox9} />
        <DesignCard title="10. Bubble Style" Component={InputBox10} />
        <DesignCard title="11. Cloud Glass" Component={InputBox11} />
        <DesignCard title="12. The Spotlight" Component={InputBox12} />
        <DesignCard title="13. Pulse Glow" Component={InputBox13} />
        <DesignCard title="14. Compact Sidebar" Component={InputBox14} />
      </section>

      <footer className="fixed bottom-0 w-full bg-white/90 backdrop-blur-md p-4 text-center border-t border-brand-2 shadow-lg">
        <p className="text-sm font-medium text-brand-9 uppercase tracking-widest">Premium UI Components</p>
      </footer>
    </div>
  );
};

const DesignCard = ({ title, Component, darkBg = false }: { title: string, Component: any, darkBg?: boolean }) => (
  <div className="space-y-4">
    <h3 className="text-sm font-bold text-grayScale-5 uppercase tracking-wider pl-1">{title}</h3>
    <div className={`p-6 rounded-2xl border border-grayScale-2 bg-white shadow-sm ${darkBg ? 'bg-gradient-to-br from-brand-11 to-brand-13' : ''}`}>
      <Component />
    </div>
  </div>
);

export default App;

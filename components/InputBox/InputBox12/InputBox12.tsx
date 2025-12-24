
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox12: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full flex flex-col items-center bg-white border border-grayScale-2 rounded-3xl overflow-hidden shadow-2xl">
      <div className="w-full flex items-center px-6 py-5">
        <div className="text-brand-9 mr-4"><Search size={28} strokeWidth={1.5} /></div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="What do you need?"
          className="flex-grow outline-none text-2xl font-light text-grayScale-10 placeholder-grayScale-3"
        />
      </div>
      <div className="w-full flex justify-between items-center bg-grayScale-1 px-6 py-3 border-t border-grayScale-2">
        <div className="flex gap-4">
          <button className="flex items-center gap-2 text-xs font-semibold text-grayScale-6 hover:text-brand-8 transition-colors">
            <Paperclip size={16} /> ATTACH
          </button>
          <button className="flex items-center gap-2 text-xs font-semibold text-grayScale-6 hover:text-brand-8 transition-colors">
            <Mic size={16} /> VOICE
          </button>
        </div>
        <button className="flex items-center gap-3 bg-brand-12 text-white px-6 py-2 rounded-full hover:bg-brand-10 transition-colors shadow-lg shadow-brand-12/20 active:translate-y-0.5">
          <span className="text-sm font-bold tracking-tighter">ASK AI</span>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};
export default InputBox12;

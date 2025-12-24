
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox8: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="flex flex-col w-full border-2 border-brand-12 bg-grayScale-1">
      <div className="flex items-center border-b-2 border-brand-12">
        <div className="p-3 bg-brand-12 text-white"><Search size={20} /></div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="BLOCK INPUT SYSTEM..."
          className="flex-grow px-4 py-3 outline-none bg-transparent font-mono text-sm tracking-wider uppercase"
        />
      </div>
      <div className="flex justify-between items-center bg-white p-1">
        <div className="flex">
          <button className="p-2 text-brand-11 hover:bg-brand-2 transition-colors border-r border-brand-12/10"><Paperclip size={18} /></button>
          <button className="p-2 text-brand-11 hover:bg-brand-2 transition-colors"><Mic size={18} /></button>
        </div>
        <button className="px-6 py-2 bg-brand-11 text-white hover:bg-brand-12 active:bg-brand-13 transition-colors flex items-center gap-2">
          <span className="text-xs font-bold tracking-widest">SUBMIT</span>
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};
export default InputBox8;

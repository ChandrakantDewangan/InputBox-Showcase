
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox10: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="flex items-center w-full gap-2">
      <div className="w-12 h-12 flex items-center justify-center bg-brand-2 text-brand-8 rounded-full shadow-sm">
        <Search size={20} />
      </div>
      <div className="flex-grow bg-white border border-brand-2 rounded-2xl px-5 py-3 shadow-sm focus-within:shadow-md transition-shadow">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Bubble message..."
          className="w-full outline-none text-grayScale-8"
        />
      </div>
      <div className="flex items-center gap-2">
        <button className="w-10 h-10 flex items-center justify-center text-grayScale-5 hover:text-brand-8 hover:bg-brand-1 rounded-full"><Paperclip size={18} /></button>
        <button className="w-10 h-10 flex items-center justify-center text-grayScale-5 hover:text-brand-8 hover:bg-brand-1 rounded-full"><Mic size={18} /></button>
        <button className="w-12 h-12 flex items-center justify-center bg-brand-11 text-white rounded-full hover:rotate-12 transition-transform shadow-lg"><Send size={20} /></button>
      </div>
    </div>
  );
};
export default InputBox10;

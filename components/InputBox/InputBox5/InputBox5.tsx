
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox5: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="flex items-center w-full bg-grayScale-10 rounded-xl p-1.5 shadow-xl border border-grayScale-9">
      <div className="flex items-center flex-grow">
        <div className="pl-4 pr-2 text-grayScale-6">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter command..."
          className="w-full py-2.5 outline-none bg-transparent text-grayScale-1 placeholder-grayScale-7 text-sm"
        />
      </div>
      <div className="flex items-center gap-1">
        <button className="p-2 text-grayScale-5 hover:text-brand-3 hover:bg-white/5 rounded-lg transition-colors">
          <Paperclip size={18} />
        </button>
        <button className="p-2 text-grayScale-5 hover:text-brand-3 hover:bg-white/5 rounded-lg transition-colors">
          <Mic size={18} />
        </button>
        <button className="ml-1 p-2.5 bg-brand-8 text-white rounded-lg hover:bg-brand-7 shadow-lg shadow-brand-10/20 active:scale-95 transition-all">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
export default InputBox5;

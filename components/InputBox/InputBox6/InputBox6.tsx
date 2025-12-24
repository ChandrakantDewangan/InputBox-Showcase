
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox6: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="flex items-center w-full bg-grayScale-1 rounded-2xl p-2 shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff]">
      <div className="flex-grow flex items-center px-4 py-2 rounded-xl shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] mr-4">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Soft typing..."
          className="w-full outline-none bg-transparent text-grayScale-8 placeholder-grayScale-4"
        />
      </div>
      <div className="flex items-center gap-2">
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-brand-7 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,inset_-2px_-2px_4px_#ffffff] transition-all">
          <Search size={18} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-brand-7 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,inset_-2px_-2px_4px_#ffffff] transition-all">
          <Paperclip size={18} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-brand-7 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,inset_-2px_-2px_4px_#ffffff] transition-all">
          <Mic size={18} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-brand-8 text-white shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] active:scale-95 transition-all">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};
export default InputBox6;

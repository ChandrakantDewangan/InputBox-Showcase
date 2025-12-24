
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

interface InputBoxProps {
  placeholder?: string;
  onSend?: (value: string) => void;
}

const InputBox3: React.FC<InputBoxProps> = ({ placeholder = "Write something...", onSend }) => {
  const [value, setValue] = useState('');

  return (
    <div className="relative w-full">
      <div className="flex items-center w-full bg-white shadow-[0_10px_25px_-5px_rgba(9,88,217,0.1)] rounded-2xl overflow-hidden group border-t border-brand-2">
        <div className="p-4 text-brand-4 group-focus-within:text-brand-8 transition-colors">
          <Search size={22} />
        </div>
        
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="flex-grow py-5 outline-none text-grayScale-10 text-lg placeholder-grayScale-4 bg-transparent"
        />

        <div className="flex items-center gap-3 px-4 border-l border-brand-2 my-4">
          <button className="text-grayScale-6 hover:text-brand-8 transition-colors">
            <Paperclip size={20} />
          </button>
          <button className="text-grayScale-6 hover:text-brand-8 transition-colors">
            <Mic size={20} />
          </button>
          <button className="ml-2 text-brand-8 hover:text-brand-10 transition-transform active:translate-x-1">
            <Send size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>
      <div className="absolute -bottom-1 left-4 right-4 h-1 bg-brand-8 scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300 origin-center rounded-full"></div>
    </div>
  );
};

export default InputBox3;

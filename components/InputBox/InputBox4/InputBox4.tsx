
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

interface InputBoxProps {
  placeholder?: string;
  onSend?: (value: string) => void;
}

const InputBox4: React.FC<InputBoxProps> = ({ placeholder = "Secure connection...", onSend }) => {
  const [value, setValue] = useState('');

  return (
    <div className="flex items-center w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 shadow-2xl">
      <div className="px-3 text-white/60">
        <Search size={18} />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-grow bg-transparent border-none outline-none text-white placeholder-white/40 font-light text-base py-2"
      />

      <div className="flex items-center gap-2">
        <button className="w-9 h-9 flex items-center justify-center bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all">
          <Paperclip size={16} />
        </button>
        <button className="w-9 h-9 flex items-center justify-center bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all">
          <Mic size={16} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center bg-brand-4 text-brand-13 rounded-lg hover:bg-white hover:scale-105 transition-all">
          <Send size={18} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default InputBox4;

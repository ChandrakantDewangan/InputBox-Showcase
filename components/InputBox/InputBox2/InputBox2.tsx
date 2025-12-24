
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

interface InputBoxProps {
  placeholder?: string;
  onSend?: (value: string) => void;
}

const InputBox2: React.FC<InputBoxProps> = ({ placeholder = "Send a message", onSend }) => {
  const [value, setValue] = useState('');

  return (
    <div className="flex items-center w-full bg-brand-2 rounded-full p-1 border border-brand-3 shadow-inner group">
      <div className="flex items-center flex-grow pl-6 pr-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full py-3 outline-none bg-transparent text-brand-12 font-medium placeholder-brand-5"
        />
      </div>
      
      <div className="flex items-center gap-1 pr-1">
        <button className="w-10 h-10 flex items-center justify-center text-brand-6 hover:text-brand-9 hover:bg-white rounded-full transition-all">
          <Search size={18} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-brand-6 hover:text-brand-9 hover:bg-white rounded-full transition-all">
          <Paperclip size={18} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center text-brand-6 hover:text-brand-9 hover:bg-white rounded-full transition-all">
          <Mic size={18} />
        </button>
        <button 
          className="w-12 h-12 flex items-center justify-center bg-brand-8 text-white rounded-full shadow-lg hover:bg-brand-9 active:scale-95 transition-all ml-1"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default InputBox2;

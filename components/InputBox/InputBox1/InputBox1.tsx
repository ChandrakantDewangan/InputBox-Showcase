
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

interface InputBoxProps {
  placeholder?: string;
  onSend?: (value: string) => void;
}

const InputBox1: React.FC<InputBoxProps> = ({ placeholder = "Search or type...", onSend }) => {
  const [value, setValue] = useState('');

  const handleSend = () => {
    if (value.trim() && onSend) {
      onSend(value);
      setValue('');
    }
  };

  return (
    <div className="flex items-center w-full bg-white border border-brand-4 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-brand-5 focus-within:border-transparent transition-all duration-200">
      <div className="flex-grow flex items-center px-4">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="w-full py-3 outline-none text-grayScale-9 placeholder-grayScale-5 bg-transparent"
        />
      </div>
      
      <div className="flex items-center gap-2 pr-3 text-brand-8">
        <button className="p-2 hover:bg-brand-2 rounded-full transition-colors" title="Search">
          <Search size={20} />
        </button>
        <button className="p-2 hover:bg-brand-2 rounded-full transition-colors" title="Attach file">
          <Paperclip size={20} />
        </button>
        <button className="p-2 hover:bg-brand-2 rounded-full transition-colors" title="Voice input">
          <Mic size={20} />
        </button>
        <button 
          onClick={handleSend}
          className={`p-2 rounded-full transition-all ${value.trim() ? 'bg-brand-8 text-white scale-110 shadow-md' : 'text-brand-4 pointer-events-none'}`}
          title="Send"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default InputBox1;


import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox13: React.FC = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState('');
  
  return (
    <div className={`w-full flex items-center bg-white rounded-2xl p-2 border-2 transition-all duration-300 ${isFocused ? 'border-brand-6 shadow-[0_0_20px_rgba(33,126,207,0.3)]' : 'border-grayScale-2 shadow-sm'}`}>
      <div className="flex-grow flex items-center px-3">
        <Search size={18} className={`transition-colors duration-300 ${isFocused ? 'text-brand-6' : 'text-grayScale-4'}`} />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Focus to pulse..."
          className="w-full py-3 px-3 outline-none bg-transparent text-grayScale-8"
        />
      </div>
      <div className="flex items-center gap-1">
        <button className="w-10 h-10 flex items-center justify-center rounded-xl text-grayScale-5 hover:bg-brand-2 hover:text-brand-8 transition-all"><Paperclip size={18} /></button>
        <button className="w-10 h-10 flex items-center justify-center rounded-xl text-grayScale-5 hover:bg-brand-2 hover:text-brand-8 transition-all"><Mic size={18} /></button>
        <button className={`ml-2 w-12 h-12 flex items-center justify-center rounded-xl transition-all ${value.length > 0 ? 'bg-brand-6 text-white scale-100 shadow-lg' : 'bg-grayScale-2 text-grayScale-4 scale-90'}`}>
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};
export default InputBox13;

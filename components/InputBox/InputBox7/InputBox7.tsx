
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox7: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="p-[1px] rounded-xl bg-gradient-to-r from-brand-3 via-brand-8 to-brand-12 shadow-md">
      <div className="flex items-center w-full bg-white rounded-[11px] px-4 py-2">
        <div className="text-brand-8 mr-3">
          <Search size={20} />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Gradient vibes..."
          className="flex-grow py-2 outline-none text-grayScale-9 placeholder-grayScale-4"
        />
        <div className="flex items-center gap-3">
          <button className="text-brand-5 hover:text-brand-8 transition-colors"><Paperclip size={18} /></button>
          <button className="text-brand-5 hover:text-brand-8 transition-colors"><Mic size={18} /></button>
          <button className="text-brand-8 hover:text-brand-11 transform hover:scale-110 transition-transform"><Send size={22} /></button>
        </div>
      </div>
    </div>
  );
};
export default InputBox7;


import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox11: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full bg-gradient-to-r from-brand-1 to-brand-2/50 backdrop-blur-sm border-2 border-white rounded-3xl p-3 flex items-center shadow-lg shadow-brand-2/20">
      <div className="flex-grow flex items-center bg-white/40 rounded-2xl px-4 mr-3">
        <div className="text-brand-5 mr-3"><Search size={18} /></div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Floating in the clouds..."
          className="w-full py-2.5 outline-none bg-transparent text-brand-11 placeholder-brand-4 italic"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="text-brand-6 hover:text-brand-8"><Paperclip size={20} /></button>
        <button className="text-brand-6 hover:text-brand-8"><Mic size={20} /></button>
        <div className="w-px h-6 bg-brand-3 mx-1"></div>
        <button className="p-2.5 bg-brand-5 text-white rounded-xl hover:bg-brand-7 transition-all"><Send size={20} /></button>
      </div>
    </div>
  );
};
export default InputBox11;

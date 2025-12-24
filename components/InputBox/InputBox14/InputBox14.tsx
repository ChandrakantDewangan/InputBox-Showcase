
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox14: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full flex flex-col gap-2 bg-brand-12 p-2 rounded-2xl shadow-inner">
      <div className="flex items-center bg-brand-13/50 rounded-xl px-3 py-2">
        <Search size={14} className="text-brand-4 mr-2" />
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Quick chat..."
          className="w-full outline-none bg-transparent text-white text-xs placeholder-brand-5"
        />
      </div>
      <div className="flex justify-between items-center px-1">
        <div className="flex gap-3 text-brand-4">
          <button className="hover:text-white transition-colors"><Paperclip size={14} /></button>
          <button className="hover:text-white transition-colors"><Mic size={14} /></button>
        </div>
        <button className="bg-brand-4 text-brand-13 p-1.5 rounded-lg hover:bg-white transition-colors">
          <Send size={14} />
        </button>
      </div>
    </div>
  );
};
export default InputBox14;

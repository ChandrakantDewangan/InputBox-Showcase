
import React, { useState } from 'react';
import { Search, Paperclip, Mic, Send } from 'lucide-react';

const InputBox9: React.FC = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full flex items-center group relative border-b-2 border-grayScale-3 focus-within:border-brand-8 transition-colors duration-500">
      <div className="pr-3 text-grayScale-4 group-focus-within:text-brand-8 transition-colors">
        <Search size={20} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type light..."
        className="flex-grow py-4 outline-none bg-transparent text-xl font-light text-grayScale-9 placeholder-grayScale-3"
      />
      <div className="flex items-center gap-4 opacity-40 group-focus-within:opacity-100 transition-opacity">
        <button className="hover:text-brand-8 transition-colors"><Paperclip size={20} /></button>
        <button className="hover:text-brand-8 transition-colors"><Mic size={20} /></button>
        <button className="text-brand-8 transform hover:scale-125 transition-transform"><Send size={24} /></button>
      </div>
    </div>
  );
};
export default InputBox9;


import React, { useState } from 'react';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  onGenerateImage: () => void;
  isLoading: boolean;
  isGeneratingImage: boolean;
  canGenerateImage: boolean;
}

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M3.105 2.289a.75.75 0 0 0-.826.95l1.414 4.949a.75.75 0 0 0 .135.252l.163.245c.038.058.078.114.12.168l.432.551a.75.75 0 0 0 .866.273l.253-.09a.75.75 0 0 1 .728.018l.432.324a.75.75 0 0 0 .966-.364l1.414-4.949a.75.75 0 0 0-.95-.826l-4.949 1.414a.75.75 0 0 0-.364.966l.324.432a.75.75 0 0 1 .018.728l-.09.253a.75.75 0 0 0 .273.866l.551.432c.054.042.11.082.168.12l.245.163a.75.75 0 0 0 .252.135l4.949 1.414a.75.75 0 0 0 .95-.826l-1.414-4.949a.75.75 0 0 0-.95-.826l-4.949 1.414Z" />
  </svg>
);

const ImageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
      <path fillRule="evenodd" d="M1 5.25A2.25 2.25 0 0 1 3.25 3h13.5A2.25 2.25 0 0 1 19 5.25v9.5A2.25 2.25 0 0 1 16.75 17H3.25A2.25 2.25 0 0 1 1 14.75v-9.5Zm1.5 5.81v3.69c0 .414.336.75.75.75h13.5a.75.75 0 0 0 .75-.75v-2.44l-2.22-2.22a.75.75 0 0 0-1.06 0l-1.91 1.91-1.06-1.06a.75.75 0 0 0-1.06 0l-3.19 3.19a.75.75 0 0 0 0 1.06l1.52 1.53a.75.75 0 0 0 1.06 0l2.69-2.69a.75.75 0 0 0 0-1.06l-1.52-1.52a.75.75 0 0 0-1.06 0l-1.69 1.69-2.44-2.44a.75.75 0 0 0-1.06 0l-2.22 2.22Z" clipRule="evenodd" />
    </svg>
);

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onGenerateImage, isLoading, isGeneratingImage, canGenerateImage }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <button
        type="button"
        onClick={onGenerateImage}
        disabled={isLoading || isGeneratingImage || !canGenerateImage}
        className="p-2 rounded-full text-stone-500 hover:bg-amber-100 hover:text-amber-700 disabled:text-stone-300 disabled:bg-transparent disabled:cursor-not-allowed transition-colors"
        aria-label="Generate Image"
      >
        {isGeneratingImage ? 
            <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div> : 
            <ImageIcon />
        }
      </button>

      <div className="relative flex-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder="Pergunte algo..."
          rows={1}
          className="w-full resize-none p-3 pr-12 rounded-2xl border border-stone-300 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-shadow bg-stone-50"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="absolute right-2 bottom-2 p-2 rounded-full bg-amber-600 text-white hover:bg-amber-700 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
          aria-label="Send Message"
        >
          <SendIcon />
        </button>
      </div>
    </form>
  );
};

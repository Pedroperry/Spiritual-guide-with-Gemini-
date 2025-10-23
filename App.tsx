
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { getChatResponse, generateImageForTopic } from './services/geminiService';
import type { Message } from './types';
import { Role } from './types';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: Role.BOT,
      text: 'Paz e bem! Eu sou seu guia espiritual. Como posso ajudar em sua jornada de fé hoje? Sinta-se à vontade para perguntar sobre as Escrituras, a doutrina ou qualquer questão da vida.',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: Role.USER, text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const { text: botText, sources } = await getChatResponse(text);

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: Role.BOT,
      text: botText,
      sources,
    };
    setMessages(prev => [...prev, botMessage]);
    setIsLoading(false);
  }, []);

  const handleGenerateImage = useCallback(async () => {
    const lastBotMessage = messages.slice().reverse().find(m => m.role === Role.BOT);
    if (!lastBotMessage || isGeneratingImage) return;

    setIsGeneratingImage(true);
    const imageUrl = await generateImageForTopic(lastBotMessage.text);
    if (imageUrl) {
      setMessages(prev =>
        prev.map(m =>
          m.id === lastBotMessage.id ? { ...m, image: imageUrl } : m
        )
      );
    }
    setIsGeneratingImage(false);
  }, [messages, isGeneratingImage]);
  
  const canGenerateImage = messages.some(m => m.role === Role.BOT && m.id !== 'init' && !m.image);


  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-stone-100 to-amber-50">
      <header className="p-4 border-b border-stone-200/80 bg-white/50 backdrop-blur-sm shadow-sm">
        <h1 className="text-2xl font-bold text-center text-stone-700 tracking-wide">Guia Espiritual Católico</h1>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <ChatWindow messages={messages} isLoading={isLoading} />
      </main>
      <footer className="p-4 bg-white/50 backdrop-blur-sm border-t border-stone-200/80">
        <ChatInput
          onSendMessage={handleSendMessage}
          onGenerateImage={handleGenerateImage}
          isLoading={isLoading}
          isGeneratingImage={isGeneratingImage}
          canGenerateImage={canGenerateImage}
        />
      </footer>
    </div>
  );
};

export default App;

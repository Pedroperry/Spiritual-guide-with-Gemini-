
import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { Role } from '../types';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const endOfMessagesRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="space-y-6">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
            <div className="flex items-center space-x-2 bg-white px-4 py-3 rounded-2xl rounded-bl-none shadow-md border border-stone-200">
                <div className="w-2.5 h-2.5 bg-stone-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                <div className="w-2.5 h-2.5 bg-stone-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                <div className="w-2.5 h-2.5 bg-stone-400 rounded-full animate-pulse"></div>
            </div>
        </div>
      )}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

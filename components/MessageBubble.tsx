
import React from 'react';
import type { Message } from '../types';
import { Role } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const BotIcon = () => (
    <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center text-white font-serif text-lg flex-shrink-0">
        AI
    </div>
);

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-stone-400 flex items-center justify-center text-white font-serif text-lg flex-shrink-0">
        U
    </div>
);


export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  const bubbleClasses = isUser
    ? 'bg-amber-600 text-white rounded-tr-none'
    : 'bg-white text-stone-800 rounded-tl-none border border-stone-200';
  const containerClasses = isUser ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex items-start gap-3 max-w-2xl ${containerClasses} ${isUser ? 'ml-auto' : 'mr-auto'}`}>
        {!isUser && <BotIcon />}
        <div className={`rounded-2xl shadow-md p-4 ${bubbleClasses}`}>
          <p className="whitespace-pre-wrap">{message.text}</p>
          {message.image && (
            <div className="mt-4 border-t border-stone-200/50 pt-4">
              <img src={message.image} alt="Generated explanation" className="rounded-lg shadow-lg w-full" />
            </div>
          )}
          {message.sources && message.sources.length > 0 && (
             <div className="mt-4 pt-3 border-t border-stone-300/50">
                <h4 className="text-xs font-semibold text-stone-500 mb-2">Sources:</h4>
                <ul className="space-y-1">
                    {message.sources.map((source, index) => source.web && (
                        <li key={index}>
                            <a href={source.web.uri} target="_blank" rel="noopener noreferrer" className="text-xs text-amber-700 hover:underline truncate block">
                                {source.web.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
          )}
        </div>
        {isUser && <UserIcon />}
    </div>
  );
};

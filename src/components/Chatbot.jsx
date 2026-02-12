import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader } from 'lucide-react';
import { chatWithGemini } from '../services/gemini';
import { useChatStore } from '../store';

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { messages, addMessage } = useChatStore();

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    addMessage({ role: 'user', content: input });
    setInput('');
    setLoading(true);
    try {
      const response = await chatWithGemini(input, messages);
      addMessage({ role: 'assistant', content: response });
    } catch (error) {
      console.error('Chat error:', error);
      addMessage({ role: 'assistant', content: `Error: ${error.message || 'Please check your Gemini API key in .env file'}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (<div className="text-center text-gray-400 mt-20"><Bot size={64} className="mx-auto mb-4 text-purple-400" /><h3 className="text-2xl font-bold mb-2">Hi! I'm FitAI</h3><p>Ask me about workouts, nutrition, or fitness goals!</p></div>)}
        {messages.map((msg) => (<div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>{msg.role === 'assistant' && (<div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-full h-10 w-10 flex items-center justify-center flex-shrink-0"><Bot size={20} /></div>)}<div className={`max-w-[70%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-gradient-to-r from-indigo-500 to-purple-600' : 'glass'}`}><p className="whitespace-pre-wrap">{msg.content}</p></div>{msg.role === 'user' && (<div className="bg-white/20 p-2 rounded-full h-10 w-10 flex items-center justify-center flex-shrink-0"><User size={20} /></div>)}</div>))}
        {loading && (<div className="flex gap-3"><div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-full h-10 w-10 flex items-center justify-center"><Bot size={20} /></div><div className="glass p-4 rounded-2xl"><Loader className="animate-spin" size={20} /></div></div>)}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 glass m-4 rounded-2xl"><div className="flex gap-2"><input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Ask me anything about fitness..." className="input-field flex-1" disabled={loading} /><button onClick={handleSend} disabled={loading || !input.trim()} className="btn-primary"><Send size={20} /></button></div></div>
    </div>
  );
}

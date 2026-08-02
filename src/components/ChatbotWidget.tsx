import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, MessageSquare, Sparkles, RefreshCw, Flame, Trash2, MapPin, Phone } from 'lucide-react';
import { Language } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  isError?: boolean;
}

interface ChatbotWidgetProps {
  lang: Language;
}

const WEBHOOK_URL = 'https://wajud.app.n8n.cloud/webhook/Tech';

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [sessionId] = useState(() => 'sess_' + Math.random().toString(36).substring(2, 9));
  
  const isAr = lang === 'ar';

  const initialWelcomeText = isAr
    ? 'أهلاً بك في محطة غاز جولدن (Golden Gas)! ⛽\nأنا مساعدك الذكي لمساعدتك في أسعار الغاز، طلبات التوصيل للمنازل في إيلورين، الأسطوانات والطلبات الجملة. كيف يمكنني خدمتك اليوم؟'
    : 'Welcome to Golden Gas Skid Plant Ilorin! ⛽\nI am your AI assistant here to help you with LPG prices, doorstep cylinder refill in Ilorin, new cylinders, and bulk orders. How can I assist you today?';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome_msg',
      sender: 'bot',
      text: initialWelcomeText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen]);

  const quickPrompts = isAr
    ? [
        'ما هو سعر كيلو الغاز اليوم؟ 💰',
        'كيف أطلب خدمة التوصيل للمنزل في إيلورين؟ 🚚',
        'أين تقع محطة غاز جولدن؟ 📍',
        'كم يوم تكفيني أسطوانة 12.5 كجم؟ ⏱️'
      ]
    : [
        'What is current gas rate per kg? 💰',
        'How do I book doorstep pickup in Ilorin? 🚚',
        'Where is Golden Gas Skid located? 📍',
        'How many days will 12.5kg gas last? ⏱️'
      ];

  // Knowledge base fallback response generator in case webhook encounters network/CORS issue
  const getKnowledgeBaseFallback = (query: string): string => {
    const q = query.toLowerCase();
    
    if (q.includes('price') || q.includes('rate') || q.includes('cost') || q.includes('naira') || q.includes('سعر') || q.includes('كم')) {
      return isAr
        ? '🔥 أسعار تعبئة الغاز الحالية في محطة جولدن غاز (إيلورين):\n• سعر الكيلو: 1,250 نيرة\n• 3 كجم: 3,750 نيرة\n• 6 كجم: 7,500 نيرة\n• 12.5 كجم: 15,625 نيرة\n• 25 كجم: 31,250 نيرة\n• 50 كجم (صناعي): 62,500 نيرة\n\nتأتي جميع المعبآت بشعلة زرقاء نقية 100% وموزونة بميزان إلكتروني دقيق!'
        : '🔥 Current LPG Refill Rates at Golden Gas Skid Plant (Ilorin):\n• Rate per kg: ₦1,250\n• 3kg Refill: ₦3,750\n• 6kg Refill: ₦7,500\n• 12.5kg Refill: ₦15,625\n• 25kg Refill: ₦31,250\n• 50kg Industrial Refill: ₦62,500\n\nAll refills are measured on precision digital scales with 100% blue flame guarantee!';
    }
    
    if (q.includes('location') || q.includes('where') || q.includes('address') || q.includes('عنوان') || q.includes('أين') || q.includes('موقع')) {
      return isAr
        ? '📍 موقع محطة غاز جولدن (Golden Gas Skid Plant):\nطريق فيت / منطقة أوفا غاربا (Fate Road / Offa Garba Area)، إيلورين، ولاية كوارا.\n\n⏰ أوقات العمل:\nالإثنين - السبت: 7:00 صباحاً - 8:00 مساءً\nالأحد: 9:00 صباحاً - 6:00 مساءً\n📞 الهاتف: 08105642834'
        : '📍 Golden Gas Skid Plant Location:\nFate Road / Offa Garba Area, Ilorin, Kwara State, Nigeria.\n\n⏰ Operating Hours:\nMon - Sat: 7:00 AM - 8:00 PM\nSunday: 9:00 AM - 6:00 PM\n📞 Direct Line: 08105642834';
    }

    if (q.includes('delivery') || q.includes('home') || q.includes('pickup') || q.includes('توصيل') || q.includes('منزل') || q.includes('استلام')) {
      return isAr
        ? '🚚 خدمة التوصيل والاستلام من الباب في إيلورين:\nيقوم مندوبونا باستلام أسطوانتك الفارغة من منزلكم في أحياء إيلورين (مثل Tanke, Fate, Gaa Akanbi, Adewole, Challenge, Kulende...) وإعادتها معبأة ومفحوصة بالكامل!\n\nيمكنك تقديم طلب التوصيل مباشرة من علامة التبويب "Home Service" في أعلى الصفحة.'
        : '🚚 Doorstep Pickup & Delivery in Ilorin:\nOur dispatch riders pick up your empty cylinder right from your home anywhere in Ilorin (Tanke, Fate, Gaa Akanbi, Adewole, Challenge, Kulende, etc.) and return it filled & leak-tested!\n\nYou can schedule a delivery anytime by clicking on the "Home Service" tab above.';
    }

    if (q.includes('bulk') || q.includes('hotel') || q.includes('bakery') || q.includes('restaurant') || q.includes('جملة') || q.includes('فندق') || q.includes('مخبز')) {
      return isAr
        ? '🏭 طلبات الغاز بالجملة والتوريد التجاري:\nنوفر التوريد المنتظم للفنادق، المخابز، المطاعم، والمدارس في ولاية كوارا بأسعار خاصة وخطة توريد أسبوعية أو شهرية.\n\nتفضل بزيارة قسم "Bulk Orders" لتقديم نموذج الطلب التجاري!'
        : '🏭 Commercial & Industrial LPG Bulk Supply:\nWe supply bakeries, hotels, restaurants, school cafeterias, and factories across Kwara State with wholesale pricing and scheduled weekly/monthly refill contracts.\n\nVisit the "Bulk Orders" tab on our menu to submit a corporate request!';
    }

    return isAr
      ? 'شكراً لتواصلك مع محطة غاز جولدن (Ilorin)! نحن نوفر تعبئة الغاز بدقة إلكترونية، توصيل المنازل، أسطوانات معتمدة، وتوريد الجملة.\nلأي استفسار مباشر يمكنكم الاتصال بنا على: 08105642834'
      : 'Thank you for contacting Golden Gas Skid Plant (Ilorin)! We offer digital precision gas refills, doorstep delivery, certified gas cylinders, and bulk commercial supply.\nFor immediate support, feel free to call our direct line at 08105642834.';
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: 'usr_' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      // Send payload to n8n Webhook
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json, text/plain, */*'
        },
        body: JSON.stringify({
          message: text,
          chatInput: text,
          query: text,
          sessionId,
          lang,
          source: 'golden_gas_website'
        })
      });

      let botReply = '';

      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          // Extract reply from typical n8n json outputs
          if (typeof data === 'string') {
            botReply = data;
          } else if (Array.isArray(data) && data.length > 0) {
            const first = data[0];
            botReply = first.output || first.response || first.reply || first.message || first.text || JSON.stringify(first);
          } else if (typeof data === 'object' && data !== null) {
            botReply = data.output || data.response || data.reply || data.message || data.text || data.json?.output || data.json?.text || '';
          }
        } else {
          botReply = await response.text();
        }
      }

      // If webhook response was empty or non-200, use knowledge base fallback
      if (!botReply || typeof botReply !== 'string' || botReply.trim() === '') {
        botReply = getKnowledgeBaseFallback(text);
      }

      const botMsg: Message = {
        id: 'bot_' + Date.now(),
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      if (!isOpen) setHasUnread(true);
    } catch (err) {
      console.warn('n8n Webhook direct response error/CORS fallback:', err);
      // Seamlessly fall back to embedded Golden Gas knowledge base
      const fallbackReply = getKnowledgeBaseFallback(text);
      const botMsg: Message = {
        id: 'bot_' + Date.now(),
        sender: 'bot',
        text: fallbackReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      if (!isOpen) setHasUnread(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome_msg_reset',
        sender: 'bot',
        text: initialWelcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <>
      {/* Floating Action Toggle Button */}
      <div 
        className={`fixed z-50 transition-all duration-300 ${
          isAr ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
        } bottom-20 md:bottom-6`}
      >
        <motion.button
          id="golden-gas-chatbot-trigger"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen((prev) => !prev);
            setHasUnread(false);
          }}
          className="relative group flex items-center gap-2.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white px-4 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-200 border border-amber-300/40"
          aria-label="Chat with Golden Gas AI Assistant"
        >
          <div className="relative">
            <Bot className="w-6 h-6 text-amber-100" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-amber-600"></span>
            </span>
          </div>

          <span className="hidden sm:inline font-bold text-sm tracking-wide font-sans-natural">
            {isOpen ? (isAr ? 'إغلاق المحادثة' : 'Close AI Chat') : (isAr ? 'مساعد جولدن غاز' : 'Chat with AI')}
          </span>

          {hasUnread && !isOpen && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce shadow">
              1
            </span>
          )}
        </motion.button>
      </div>

      {/* Floating Chat Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="golden-gas-chatbot-window"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`fixed z-50 ${
              isAr ? 'left-3 sm:left-6' : 'right-3 sm:right-6'
            } bottom-24 md:bottom-20 w-[calc(100vw-1.5rem)] sm:w-[420px] h-[550px] max-h-[80vh] bg-stone-900 text-stone-100 rounded-3xl shadow-2xl border border-stone-800 flex flex-col overflow-hidden backdrop-blur-xl ${
              isAr ? 'font-arabic' : 'font-sans-natural'
            }`}
          >
            {/* Header */}
            <div className="bg-stone-950/90 border-b border-stone-800 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-amber-500/20 border border-amber-400/30">
                  <Flame className="w-5 h-5 animate-pulse text-amber-200" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-stone-100 flex items-center gap-1.5">
                      Golden Gas AI
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-stone-400">
                    <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>{isAr ? 'متصل • محطة إيلورين' : 'Online • Ilorin Knowledge Base'}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleClearChat}
                  title={isAr ? 'مسح المحادثة' : 'Clear Chat'}
                  className="p-2 text-stone-400 hover:text-stone-200 hover:bg-stone-800/80 rounded-xl transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-stone-400 hover:text-stone-100 hover:bg-stone-800/80 rounded-xl transition"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Sub-Header Banner */}
            <div className="bg-amber-950/40 border-b border-amber-800/30 px-4 py-2 flex items-center justify-between text-xs text-amber-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{isAr ? 'فيت، إيلورين • 08105642834' : 'Fate Rd, Ilorin • 08105642834'}</span>
              </div>
              <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-semibold text-[10px]">
                {isAr ? 'مباشر' : 'Live n8n Bot'}
              </span>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm scrollbar-thin scrollbar-thumb-stone-800">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-amber-600 text-white rounded-br-none font-medium'
                        : 'bg-stone-800/90 text-stone-200 border border-stone-700/60 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-stone-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 bg-stone-800/60 border border-stone-700/40 px-4 py-2.5 rounded-2xl w-max">
                  <RefreshCw className="w-4 h-4 text-amber-400 animate-spin" />
                  <span className="text-xs text-stone-400 font-medium">
                    {isAr ? 'جاري الاستجابة...' : 'Golden Gas AI is thinking...'}
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Pills (Shown when conversation is short) */}
            {messages.length <= 3 && !isLoading && (
              <div className="px-3 py-2 bg-stone-950/60 border-t border-stone-800/60 flex items-center gap-2 overflow-x-auto no-scrollbar scrollbar-none">
                <span className="text-[11px] text-amber-400 font-semibold shrink-0">
                  {isAr ? 'اقترحات:' : 'Ask:'}
                </span>
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="shrink-0 text-xs bg-stone-800/90 hover:bg-stone-700 text-stone-300 hover:text-white px-3 py-1.5 rounded-full border border-stone-700 transition font-medium"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-stone-950 border-t border-stone-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب سؤالك هنا (مثل: أسعار الغاز، التوصيل...)'
                    : 'Ask about gas price, doorstep delivery, cylinders...'
                }
                disabled={isLoading}
                className="flex-1 bg-stone-900 text-stone-100 placeholder-stone-500 text-sm px-4 py-3 rounded-2xl border border-stone-800 focus:outline-none focus:border-amber-500/80 transition"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="w-11 h-11 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 disabled:hover:bg-amber-500 text-stone-950 rounded-2xl flex items-center justify-center transition shrink-0 font-bold shadow-md shadow-amber-500/20"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

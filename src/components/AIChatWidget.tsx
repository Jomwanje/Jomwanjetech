import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Minimize2, Maximize2, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  role: 'user' | 'bot';
  text: string;
  time: string;
}

const companyKnowledge: Record<string, string> = {
  default: "Hello! I'm Jomwanjes AI Assistant 🤖✨ I'm here to answer any questions about Jomwanjes Technologies. How can I help you today?",
  greeting: "👋 Welcome to Jomwanjes Technologies! I'm your AI assistant. Ask me anything about our services, pricing, team, or how we can help your business grow!",
  services: "🚀 Jomwanjes Technologies offers a wide range of services:\n\n🌐 **Web Design & Development** — Beautiful, responsive websites\n🛒 **eCommerce** — Online stores with M-Pesa integration\n🎵 **AI Music Generation** — Professional AI-composed music\n⚙️ **Management Systems** — ERP, CRM, HR systems\n🤖 **Business Automation** — Intelligent workflow automation\n📱 **Mobile Apps** — iOS & Android development\n🔍 **SEO & Marketing** — Google ranking & digital marketing\n☁️ **Cloud & DevOps** — Scalable infrastructure\n\nWhich service interests you most?",
  pricing: "💰 Our pricing packages:\n\n✅ **Starter** — KSh 30,000\n   • 1-3 pages, mobile-friendly, basic SEO\n\n⭐ **Business Pro** — KSh 35,000 (Most Popular)\n   • 1-5 pages, SEO optimized, blog, social media\n\n🛒 **Online Store** — KSh 50,000\n   • 80+ products, WooCommerce, M-Pesa payment\n\n👑 **Enterprise AI** — Custom pricing\n   • All features + AI music, management systems, automation\n\nWould you like a custom quote for your project?",
  ceo: "👨‍💼 **Joseph Mwaura Njenga** is the Founder & CEO of Jomwanjes Technologies and a Computer Science graduate from **Kirinyaga University**. He is a visionary technology entrepreneur based in Nairobi, Kenya. His mission is to bridge the digital gap in Africa by delivering world-class technology solutions. Under his leadership, Jomwanjes has grown to serve 50+ clients and deliver 200+ projects across East Africa and beyond.",
  music: "🎵 Our **AI Music Generation** service is one of our flagship offerings!\n\n🎼 We create professional, royalty-free music for:\n• Brand jingles & commercials\n• Film & video soundtracks\n• Events & ceremonies\n• Content creators\n• Games & apps\n\n🎸 Available genres: Afrobeat, Gospel, Hip-Hop, Bongo, Classical, Electronic, Genge, R&B, and more!\n\n⚡ Delivery in 24-72 hours. Contact us for a custom composition!",
  contact: "📞 Get in touch with us:\n\n📧 Email: jomwanjegachui@gmail.com\n📱 WhatsApp / Call: +254 717 065 073\n📍 Location: Nairobi, Kenya (Westlands)\n⏰ Hours: Sunday - Friday, 8AM - 8PM EAT\n\nYou can also fill out our contact form on this page and we'll get back to you within 2 hours!",
  location: "📍 Jomwanjes Technologies is headquartered in **Nairobi, Kenya**, serving clients across East Africa and globally. We work with businesses in Kenya, Uganda, Tanzania, Rwanda, and internationally through remote collaboration.",
  experience: "🏆 Jomwanjes Technologies has:\n• 5+ years of industry experience\n• 200+ successful projects delivered\n• 50+ happy clients across Kenya\n• 99% client satisfaction rate\n• Expert team of 8+ professionals\n\nWe've worked with businesses in fashion, hospitality, healthcare, logistics, agriculture, legal, and more!",
  automation: "🤖 Our **Business Automation** services help you work smarter:\n\n✅ AI Chatbots for customer service (WhatsApp, Web)\n✅ Automated email & SMS marketing\n✅ Lead qualification & follow-up automation\n✅ Inventory & order management automation\n✅ Financial reporting automation\n✅ HR workflows & payroll automation\n\nAutomation can save your business 40-60% in operational costs!",
  management: "⚙️ Our **Management Systems** are custom-built for your needs:\n\n📊 ERP Systems — Full business resource planning\n👥 CRM — Customer relationship management\n🧑‍💼 HR Systems — Staff management & payroll\n📦 Inventory — Stock tracking & alerts\n📋 Project Management — Task & team tracking\n💰 Financial Systems — Invoicing & accounting\n\nAll systems are cloud-based, mobile-friendly, and scalable!",
  ecommerce: "🛒 Our **eCommerce Solutions** are perfect for Kenyan businesses:\n\n📱 Mobile-optimized shopping experience\n💳 M-Pesa, Visa, Mastercard integration\n📦 Inventory & order management\n📊 Sales analytics dashboard\n🚀 Up to 80+ products in standard package\n🔒 Secure checkout & customer accounts\n\nWe can set up your online store in as little as 1-2 weeks!",
  team: "👥 Our talented team includes:\n\n👨‍💼 Joseph Mwaura Njenga — CEO & Founder\n👩‍💻 Amina Hassan — Lead Frontend Developer\n👨‍💻 David Kiprotich — Full-Stack Developer\n👩‍🎨 Grace Wanjiku — UI/UX Designer\n🤖 Brian Otieno — AI Engineer\n📈 Sophia Kamau — Digital Marketing Lead\n⚙️ Michael Ndung'u — Systems Architect\n🌟 Linda Cherono — Client Success Manager",
  portfolio: "🎨 Some of our recent projects:\n\n🛍️ AfriShop — eCommerce marketplace (500+ products)\n🏨 SavannaStay — Hotel booking website\n🎵 BeatForge — AI music generation platform\n🌾 HarvestPro — Farm management system\n👗 UrbanFashion — Fashion eCommerce boutique\n⚖️ LegalEdge — Law firm website & client portal\n👥 SmartHR — Complete HR management suite\n🚛 CargoTrack — Logistics management system\n\nWant to see more? Check our portfolio section!",
  seo: "🔍 Our **SEO & Digital Marketing** services:\n\n📊 Keyword research & strategy\n✅ On-page & technical SEO\n🔗 Link building & authority\n📱 Social media management\n📧 Email marketing campaigns\n💡 Google & Facebook Ads\n📈 Monthly performance reports\n\nMost clients see significant improvements in rankings within 2-4 months!",
};

function findBestResponse(input: string): string {
  const text = input.toLowerCase();
  if (text.match(/\b(hi|hello|hey|good|greet|start|begin)\b/)) return companyKnowledge.greeting;
  if (text.match(/\b(ceo|founder|joseph|mwaura|njenga|owner|director|lead)\b/)) return companyKnowledge.ceo;
  if (text.match(/\b(music|song|track|audio|beat|compose|afrobeat|gospel|genre|sound)\b/)) return companyKnowledge.music;
  if (text.match(/\b(price|cost|pricing|package|how much|kshs|kenya shillings|fee|rate|budget)\b/)) return companyKnowledge.pricing;
  if (text.match(/\b(service|offer|provide|do|build|create|develop|make)\b/)) return companyKnowledge.services;
  if (text.match(/\b(contact|email|phone|whatsapp|reach|call|talk|location|address|office)\b/)) return companyKnowledge.contact;
  if (text.match(/\b(location|where|nairobi|kenya|based|country|city|region)\b/)) return companyKnowledge.location;
  if (text.match(/\b(experience|years|history|since|founded|portfolio|past|project|done|completed)\b/)) return companyKnowledge.experience;
  if (text.match(/\b(automat|bot|chatbot|workflow|whatsapp bot|ai bot|robot)\b/)) return companyKnowledge.automation;
  if (text.match(/\b(management|system|erp|crm|hr|inventory|stock|employee|payroll|enterprise)\b/)) return companyKnowledge.management;
  if (text.match(/\b(ecommerce|e-commerce|shop|store|mpesa|m-pesa|online store|sell|product|woocommerce)\b/)) return companyKnowledge.ecommerce;
  if (text.match(/\b(team|staff|employee|member|developer|designer|engineer|who work)\b/)) return companyKnowledge.team;
  if (text.match(/\b(portfolio|work|client|showcase|example|past work)\b/)) return companyKnowledge.portfolio;
  if (text.match(/\b(seo|google|rank|marketing|ads|social media|facebook|instagram)\b/)) return companyKnowledge.seo;
  return `Thanks for your question! 🤝 Jomwanjes Technologies offers services including web design, eCommerce with M-Pesa, AI music generation, management systems, automation, SEO, mobile apps, and cloud solutions — all led by CEO Joseph Mwaura Njenga.\n\nFor detailed information, feel free to ask about:\n• Our **services** or **pricing**\n• **AI music** generation\n• **Management systems**\n• Our **team** or **CEO**\n• **Portfolio** or **contact** details\n\nOr contact us directly at info@jomwanjes.co.ke! 📧`;
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-4">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="chat-bubble-bot rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1 items-center h-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="typing-dot w-2 h-2 rounded-full bg-purple-400" />
          ))}
        </div>
      </div>
    </div>
  );
}

function formatText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-purple-300">$1</strong>');
    return (
      <span key={idx} className="block" dangerouslySetInnerHTML={{ __html: formatted || '&nbsp;' }} />
    );
  });
}

const quickReplies = ['Services', 'Pricing', 'AI Music', 'Contact Us', 'CEO Info', 'Portfolio'];

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'bot',
      text: companyKnowledge.default,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text?: string) => {
    const msgText = text || input.trim();
    if (!msgText) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      text: msgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const botResponse = findBestResponse(msgText);
    const botMsg: Message = {
      id: Date.now() + 1,
      role: 'bot',
      text: botResponse,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, botMsg]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 group"
          aria-label="Open AI Chat"
        >
          <div className="relative">
            {/* Pulse rings */}
            <div className="absolute inset-0 rounded-full bg-purple-500 pulse-ring opacity-60" />
            <div className="absolute inset-0 rounded-full bg-purple-500 pulse-ring opacity-30" style={{ animationDelay: '0.5s' }} />

            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-purple-500/50 group-hover:scale-110 transition-transform duration-300">
              <MessageSquare className="w-7 h-7 text-white" />
            </div>

            {/* Notification badge */}
            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold border-2 border-slate-900 animate-bounce">
              1
            </div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed z-50 right-4 bottom-4 sm:right-6 sm:bottom-6 transition-all duration-300 ${isMinimized ? 'h-auto' : ''}`}>
          <div className={`chat-container rounded-2xl overflow-hidden flex flex-col w-[calc(100vw-32px)] sm:w-96 ${isMinimized ? 'h-auto' : 'h-[580px] sm:h-[600px]'}`}>
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-4 flex items-center gap-3 flex-shrink-0">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-indigo-700" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white font-bold text-sm flex items-center gap-1">
                  Jomwanjes AI
                  <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                </div>
                <div className="text-indigo-200 text-xs">Online · Ask me anything</div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-1 min-h-0">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-end gap-2 mb-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.role === 'bot'
                          ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                          : 'bg-gradient-to-br from-purple-500 to-pink-600'
                      }`}>
                        {msg.role === 'bot' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
                      </div>
                      <div className={`max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === 'bot'
                            ? 'chat-bubble-bot rounded-bl-sm text-slate-200'
                            : 'chat-bubble-user rounded-br-sm text-white'
                        }`}>
                          {formatText(msg.text)}
                        </div>
                        <div className="text-slate-600 text-xs mt-1 px-1">{msg.time}</div>
                      </div>
                    </div>
                  ))}

                  {isTyping && <TypingIndicator />}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Replies */}
                <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide flex-shrink-0">
                  {quickReplies.map(reply => (
                    <button
                      key={reply}
                      onClick={() => sendMessage(reply)}
                      className="flex-shrink-0 px-3 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs hover:bg-purple-500/25 hover:text-white transition-all duration-300"
                    >
                      {reply}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10 flex-shrink-0">
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask about our services..."
                      className="chat-input flex-1 px-4 py-2.5 rounded-xl text-sm"
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={!input.trim()}
                      className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-slate-600 text-xs text-center mt-2">Powered by Jomwanjes AI 🤖</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
     </>
  );
}

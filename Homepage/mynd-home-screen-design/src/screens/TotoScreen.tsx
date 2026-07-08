import { useEffect, useRef, useState, type FormEvent } from 'react';
import Toto from '../components/Toto';
import { addFinanceEvent, parseFinanceMessage } from '../utils/financeEvents';

type TimePhase = 'morning' | 'afternoon' | 'evening' | 'night';

interface TotoScreenProps {
  userName: string;
  phase: TimePhase;
  context?: 'finance';
}

type ConversationMessage = {
  id: string;
  sender: 'user' | 'toto';
  text: string;
  detail?: string;
};

const CONVERSATION_STORAGE_KEY = 'mynd:toto:conversation-thread';
const CONVERSATION_LAST_OPENED_KEY = 'mynd:toto:conversation-last-opened';
const CONVERSATION_RESET_MS = 30 * 60 * 1000;

const starterConversation: ConversationMessage[] = [
  {
    id: 'starter-1',
    sender: 'toto',
    text: 'I am here with you.',
    detail: 'Ask me anything, continue an old thought, or leave something for me to remember quietly.',
  },
];

function loadConversationThread() {
  if (typeof window === 'undefined') return starterConversation;

  const now = Date.now();
  const lastOpened = Number(window.localStorage.getItem(CONVERSATION_LAST_OPENED_KEY) || 0);
  const shouldStartFresh = !lastOpened || now - lastOpened > CONVERSATION_RESET_MS;

  window.localStorage.setItem(CONVERSATION_LAST_OPENED_KEY, String(now));

  if (shouldStartFresh) {
    window.localStorage.removeItem(CONVERSATION_STORAGE_KEY);
    return starterConversation;
  }

  try {
    const saved = window.localStorage.getItem(CONVERSATION_STORAGE_KEY);
    if (!saved) return starterConversation;
    const parsed = JSON.parse(saved) as ConversationMessage[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : starterConversation;
  } catch {
    return starterConversation;
  }
}

const phaseCopy: Record<TimePhase, { greeting: string; line: string; mood: string }> = {
  morning: {
    greeting: 'Good Morning.',
    line: 'I have been gently arranging your day before it gets busy.',
    mood: 'Toto feels focused today.',
  },
  afternoon: {
    greeting: 'Good Afternoon.',
    line: 'I have been quietly keeping your priorities close while you move.',
    mood: 'Toto feels alert today.',
  },
  evening: {
    greeting: 'Good Evening.',
    line: 'I have been quietly organizing things for you today.',
    mood: 'Toto feels curious today.',
  },
  night: {
    greeting: 'Good Night.',
    line: 'I saved the important things softly so your mind can rest.',
    mood: 'Toto feels calm tonight.',
  },
};

const particles = [
  { left: '9%', top: '18%', delay: '0s', size: '3px' },
  { left: '22%', top: '72%', delay: '1.3s', size: '2px' },
  { left: '38%', top: '12%', delay: '2.1s', size: '4px' },
  { left: '59%', top: '24%', delay: '0.8s', size: '2px' },
  { left: '73%', top: '68%', delay: '1.7s', size: '3px' },
  { left: '88%', top: '34%', delay: '2.6s', size: '2px' },
  { left: '51%', top: '81%', delay: '3.1s', size: '3px' },
  { left: '17%', top: '43%', delay: '2.8s', size: '2px' },
];

export default function TotoScreen({ userName, phase, context }: TotoScreenProps) {
  const copy = phaseCopy[phase];
  const [activeAction, setActiveAction] = useState('Save Thought');
  const [captureType, setCaptureType] = useState('YouTube link');
  const [captureText, setCaptureText] = useState('');
  const [savedCaptures, setSavedCaptures] = useState(['Stored YouTube learning about startup pricing']);
  const [composerText, setComposerText] = useState('');
  const [conversationMessages, setConversationMessages] = useState<ConversationMessage[]>(loadConversationThread);
  const conversationScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.localStorage.setItem(CONVERSATION_STORAGE_KEY, JSON.stringify(conversationMessages));
  }, [conversationMessages]);

  useEffect(() => {
    const thread = conversationScrollRef.current;
    if (!thread) return;
    thread.scrollTo({ top: thread.scrollHeight, behavior: 'smooth' });
  }, [conversationMessages]);

  const handleCapture = (event: FormEvent) => {
    event.preventDefault();
    if (!captureText.trim()) return;
    setSavedCaptures(prev => [`${captureType}: ${captureText}`, ...prev].slice(0, 3));
    setCaptureText('');
  };

  const handleSendToToto = (event: FormEvent) => {
    event.preventDefault();
    const message = composerText.trim();
    if (!message) return;
    const financeEvent = parseFinanceMessage(message);

    if (financeEvent) {
      addFinanceEvent(financeEvent);
    }

    setConversationMessages(prev => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: message },
      financeEvent
        ? {
            id: `t-${Date.now()}`,
            sender: 'toto',
            text: `I recorded ₹${financeEvent.amount.toLocaleString('en-IN')} under ${financeEvent.category}.`,
            detail: financeEvent.type === 'expense'
              ? 'I also updated your finance category and reduced the linked account balance.'
              : 'I also updated your linked account balance and income trail.',
          }
        : {
            id: `t-${Date.now()}`,
            sender: 'toto',
            text: 'I saved this into our thread.',
            detail: 'I will connect it with your memories, schedule, spending, and health patterns when it becomes useful.',
          },
    ]);
    setComposerText('');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] pb-64 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.2),transparent_35%),radial-gradient(circle_at_100%_30%,rgba(167,139,250,0.09),transparent_30%)]" />

      <section className="relative mx-4 mt-4 overflow-hidden rounded-[36px] border border-violet-400/15 bg-gradient-to-b from-[#211747] via-[#151026] to-[#0d0b14] px-6 pb-7 pt-8 shadow-2xl shadow-violet-950/40">
        {particles.map((particle, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-violet-200/80 animate-twinkle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
            }}
          />
        ))}

        <div className="absolute left-1/2 top-12 h-48 w-48 -translate-x-1/2 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="relative mb-3">
            <div className="absolute inset-3 rounded-full bg-violet-400/20 blur-2xl animate-glow-pulse" />
            <Toto variant={phase} size={190} className="relative z-10 animate-slow-float" />
          </div>

          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.35em] text-violet-200/70">Toto's private space</p>
          <h1 className="font-heading mt-3 text-3xl font-extrabold leading-tight text-white">
            {copy.greeting}
          </h1>
          <p className="font-insight mt-3 max-w-xs text-sm leading-relaxed text-zinc-300">
            {copy.line}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-black/20 px-4 py-2 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]" />
            <span className="font-body text-xs font-semibold text-violet-100">{context === 'finance' ? 'Finance context is open with Toto' : `Toto is awake with you, ${userName}`}</span>
          </div>
        </div>
      </section>

      <TotoSection title="Conversation With Toto" icon="💬" helper="Scrollable thread">
        <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="mb-5 rounded-2xl border border-violet-400/10 bg-violet-500/10 px-4 py-3">
            <p className="font-insight text-xs leading-relaxed text-violet-100">
              This is a scrollable thread with Toto. If you come back after a while, Toto starts a fresh chat while keeping important memories stored separately.
            </p>
          </div>

          <div ref={conversationScrollRef} className="max-h-[360px] space-y-3 overflow-y-auto pr-1 no-scrollbar sm:max-h-[420px]">
            {conversationMessages.map(message => (
              message.sender === 'user' ? (
                <div key={message.id} className="ml-auto max-w-[84%] rounded-2xl rounded-tr-md bg-violet-500 px-4 py-3 shadow-lg shadow-violet-950/30">
                  <p className="font-body text-sm font-medium text-white">{message.text}</p>
                </div>
              ) : (
                <div key={message.id} className="flex max-w-[94%] items-start gap-3">
                  <Toto variant="small" />
                  <div className="rounded-2xl rounded-tl-md border border-violet-400/10 bg-[#1a1722] px-4 py-3">
                    <p className="font-insight text-sm leading-relaxed text-zinc-200">{message.text}</p>
                    {message.detail && <p className="font-insight mt-1 text-xs leading-relaxed text-zinc-400">{message.detail}</p>}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </TotoSection>

      <TotoSection title="Quick Actions" icon="⚡" helper={activeAction}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {['Save Thought', 'Save Learning', 'Ask About Spending', 'Health Review', 'Find My Documents', 'Create Reminder'].map(action => (
            <button
              key={action}
              onClick={() => setActiveAction(action)}
              className={`group rounded-[22px] border p-4 text-left transition-all active:scale-[0.98] ${
                activeAction === action
                  ? 'border-violet-400/30 bg-violet-500/15 shadow-lg shadow-violet-950/30'
                  : 'border-white/[0.04] bg-[#121215] hover:border-white/[0.08] hover:bg-[#17171d]'
              }`}
            >
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/15 bg-violet-500/10 text-sm">
                {action === 'Save Thought' ? '💭' : action === 'Save Learning' ? '📚' : action === 'Ask About Spending' ? '₹' : action === 'Health Review' ? '❤️' : action === 'Find My Documents' ? '📄' : '⏰'}
              </span>
              <span className="font-heading text-xs font-bold text-white">{action}</span>
              <p className="font-body mt-1 text-[10px] leading-relaxed text-zinc-500">One tap, Toto handles the rest.</p>
            </button>
          ))}
        </div>
      </TotoSection>

      <TotoSection title="Memory Timeline" icon="🧠" helper="Toto remembers">
        <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="relative ml-3 space-y-5 border-l border-dashed border-violet-400/20 pl-6">
            {[
              ['Today', 'Saved startup idea', 'Pricing model for creator tools'],
              ['Yesterday', 'Stored YouTube learning', 'Investing basics playlist'],
              ['Mon', 'Saved meeting note', 'Product review action points'],
              ['Sun', 'Remembered pending payment', 'Rohit owes ₹1,200'],
              ['Last week', 'Saved resume update', 'Add MYnd prototype work'],
            ].map(([time, title, detail]) => (
              <div key={title} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#121215] bg-violet-500 shadow-lg shadow-violet-500/30" />
                <p className="font-body text-[10px] font-bold uppercase tracking-wider text-violet-300/80">{time}</p>
                <h3 className="font-heading mt-1 text-sm font-bold text-white">{title}</h3>
                <p className="font-body mt-0.5 text-xs text-zinc-500">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </TotoSection>

      <TotoSection title="Learning Capture" icon="📥" helper="Permanent memory">
        <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {['YouTube link', 'Article link', 'Screenshot', 'Voice note', 'Random thought'].map(type => (
              <button
                key={type}
                onClick={() => setCaptureType(type)}
                className={`rounded-2xl border px-3 py-3 text-center font-body text-[10px] font-bold transition ${
                  captureType === type ? 'border-violet-400/30 bg-violet-500/15 text-violet-200' : 'border-white/[0.04] bg-white/[0.03] text-zinc-500'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <form onSubmit={handleCapture} className="mt-4 flex gap-2">
            <input
              value={captureText}
              onChange={event => setCaptureText(event.target.value)}
              placeholder={`Paste or type your ${captureType.toLowerCase()}...`}
              className="min-w-0 flex-1 rounded-2xl border border-white/[0.04] bg-[#18181c] px-4 py-3 font-body text-sm text-white placeholder:text-zinc-600 focus:border-violet-500/50"
            />
            <button className="rounded-2xl bg-violet-600 px-4 font-heading text-xs font-bold text-white shadow-lg shadow-violet-950/30 active:scale-95">
              Save
            </button>
          </form>

          <div className="mt-4 space-y-2">
            {savedCaptures.map(item => (
              <div key={item} className="rounded-2xl border border-violet-400/10 bg-violet-500/10 px-4 py-3">
                <p className="font-insight text-xs text-violet-100">Toto summarized and stored: {item}</p>
              </div>
            ))}
          </div>
        </div>
      </TotoSection>

      <TotoSection title="Toto Observations" icon="🔭" helper="Proactive notices">
        <div className="space-y-3">
          {[
            ['I noticed you watched 4 videos about investing this week.', 'Should I organize the learnings?', 'Organize learnings'],
            ['You spent more on food this week.', 'Should I create a soft spending alert?', 'Create alert'],
          ].map(([notice, question, action]) => (
            <div key={notice} className="rounded-[26px] border border-violet-400/15 bg-gradient-to-br from-violet-500/14 to-[#121215] p-5 shadow-xl">
              <div className="flex items-start gap-3">
                <Toto variant="small" />
                <div className="flex-1">
                  <p className="font-insight text-sm leading-relaxed text-zinc-100">{notice}</p>
                  <p className="font-body mt-1 text-xs text-zinc-500">{question}</p>
                  <div className="mt-4 flex gap-2">
                    <button className="rounded-full bg-violet-600 px-4 py-2 font-body text-xs font-bold text-white">Yes</button>
                    <button className="rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 font-body text-xs font-bold text-zinc-400">Ignore</button>
                    <button className="ml-auto rounded-full bg-white/[0.04] px-4 py-2 font-body text-xs font-bold text-violet-200">{action}</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </TotoSection>

      <TotoSection title="Recent Conversations" icon="🗂️" helper="Previous threads">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {['Startup discussion', 'Expense review', 'Resume update', 'Health review', 'Learning notes'].map((item, index) => (
            <button key={item} className="flex items-center justify-between rounded-2xl border border-white/[0.04] bg-[#121215] px-4 py-4 text-left transition hover:bg-[#17171d]">
              <div>
                <h3 className="font-heading text-sm font-bold text-white">{item}</h3>
                <p className="font-body mt-1 text-[10px] text-zinc-500">{index + 1} quiet notes saved by Toto</p>
              </div>
              <span className="text-violet-300">→</span>
            </button>
          ))}
        </div>
      </TotoSection>

      <TotoSection title="Toto Mood" icon="🐼" helper="Connection 82%">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
            <div className="flex items-center gap-3">
              <Toto variant="head" size={68} />
              <div>
                <p className="font-heading text-base font-bold text-white">{copy.mood}</p>
                <p className="font-body mt-1 text-xs leading-relaxed text-zinc-500">Looks like you have been researching startups recently.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-violet-400/15 bg-gradient-to-br from-violet-500/14 to-[#121215] p-5 shadow-xl">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-heading text-sm font-bold text-white">Connection with Toto</p>
                <p className="font-body mt-1 text-xs text-zinc-500">Toto understands you better this week.</p>
              </div>
              <span className="font-heading text-3xl font-extrabold text-white">82%</span>
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 shadow-[0_0_24px_rgba(139,92,246,0.5)]" />
            </div>
          </div>
        </div>
      </TotoSection>

      <form
        onSubmit={handleSendToToto}
        className="fixed bottom-28 left-4 right-4 z-40 mx-auto max-w-2xl rounded-[28px] border border-violet-300/20 bg-[#111116]/95 p-2 shadow-2xl shadow-violet-950/50 backdrop-blur-2xl"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/15 text-white transition active:scale-95"
            aria-label="Voice input"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
              <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
            </svg>
          </button>
          <input
            value={composerText}
            onChange={event => setComposerText(event.target.value)}
            placeholder={context === 'finance' ? 'Tell Toto about spending, salary, dues or SIPs...' : 'Tell Toto anything...'}
            className="min-w-0 flex-1 bg-transparent px-2 font-body text-sm text-white placeholder:text-zinc-600"
          />
          <button
            type="submit"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-950/40 transition active:scale-95"
            aria-label="Send message"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>
          </button>
        </div>
        <p className="px-14 pb-1 pt-1 font-body text-[10px] text-zinc-500">Pinned here while you scroll through Toto's world.</p>
      </form>
    </main>
  );
}

function TotoSection({
  title,
  icon,
  helper,
  children,
}: {
  title: string;
  icon: string;
  helper: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative px-4 mt-8">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <h2 className="font-heading text-lg font-bold text-white">{title}</h2>
        </div>
        <span className="font-body text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{helper}</span>
      </div>
      {children}
    </section>
  );
}
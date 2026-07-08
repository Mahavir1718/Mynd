import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { readFinanceEvents, type FinanceEvent } from '../utils/financeEvents';

type DetailView =
  | { type: 'account'; id: string }
  | { type: 'snapshot'; id: 'net-worth' | 'collect' | 'pay' | 'upcoming' }
  | { type: 'category'; name: string }
  | { type: 'transactions' }
  | null;

interface FinanceScreenProps {
  onOpenToto?: (context?: 'finance') => void;
}

const accounts = [
  { id: 'hdfc', name: 'Salary Account', institution: 'HDFC Bank', balance: '₹1,42,800', baseBalance: 142800, type: 'Bank Account', tint: 'from-violet-500 to-indigo-600' },
  { id: 'cash', name: 'Wallet + Cash', institution: 'Personal Cash', balance: '₹8,400', baseBalance: 8400, type: 'Cash', tint: 'from-amber-400 to-orange-600' },
  { id: 'amex', name: 'Credit Card', institution: 'Amex Platinum', balance: '₹24,500 due', baseBalance: -24500, type: 'Credit Card', tint: 'from-rose-500 to-fuchsia-600' },
  { id: 'zerodha', name: 'Investment Stack', institution: 'Zerodha + SIPs', balance: '₹6,84,000', baseBalance: 684000, type: 'Investment Account', tint: 'from-emerald-400 to-green-600' },
];

const snapshotCards = [
  { id: 'net-worth', label: 'Net Worth', value: '₹8.42L', helper: 'Assets minus liabilities', icon: '◈', tone: 'from-violet-500 to-fuchsia-500' },
  { id: 'collect', label: 'Money To Collect', value: '₹6,700', helper: 'Settlements pending', icon: '↙', tone: 'from-amber-300 to-orange-500' },
  { id: 'pay', label: 'Money To Pay', value: '₹32,900', helper: 'Liabilities ahead', icon: '↗', tone: 'from-rose-400 to-pink-500' },
  { id: 'upcoming', label: 'Upcoming Payments', value: '₹9,500', helper: 'Next 10 days', icon: '⏳', tone: 'from-sky-400 to-indigo-500' },
] as const;

const categories = [
  { name: 'Food', spent: 7200, percent: 18, icon: '🍜', color: 'from-orange-400 to-rose-500', largest: 'Swiggy', avg: '₹420', high: '₹1,240', low: '₹80' },
  { name: 'Travel', spent: 3400, percent: 9, icon: '🚕', color: 'from-sky-400 to-cyan-500', largest: 'Uber', avg: '₹310', high: '₹920', low: '₹60' },
  { name: 'Shopping', spent: 2600, percent: 7, icon: '🛍️', color: 'from-pink-400 to-fuchsia-500', largest: 'Amazon', avg: '₹650', high: '₹1,800', low: '₹199' },
  { name: 'Rent', spent: 18000, percent: 45, icon: '🏠', color: 'from-violet-400 to-indigo-500', largest: 'Landlord', avg: '₹18,000', high: '₹18,000', low: '₹18,000' },
  { name: 'Bills', spent: 3100, percent: 8, icon: '🧾', color: 'from-amber-300 to-yellow-500', largest: 'Electricity', avg: '₹775', high: '₹1,840', low: '₹299' },
  { name: 'Subscriptions', spent: 1268, percent: 3, icon: '🎧', color: 'from-purple-400 to-violet-500', largest: 'Netflix', avg: '₹317', high: '₹649', low: '₹119' },
  { name: 'Health', spent: 1900, percent: 5, icon: '❤️', color: 'from-emerald-400 to-teal-500', largest: 'Pharmacy', avg: '₹380', high: '₹900', low: '₹120' },
  { name: 'Entertainment', spent: 1600, percent: 4, icon: '🎬', color: 'from-fuchsia-400 to-purple-500', largest: 'PVR', avg: '₹400', high: '₹780', low: '₹150' },
  { name: 'Education', spent: 1200, percent: 3, icon: '📚', color: 'from-blue-400 to-indigo-500', largest: 'Udemy', avg: '₹600', high: '₹899', low: '₹301' },
  { name: 'Investments', spent: 12000, percent: 30, icon: '📈', color: 'from-emerald-400 to-green-500', largest: 'SIP', avg: '₹6,000', high: '₹10,000', low: '₹2,000' },
];

const transactions = [
  { merchant: 'Swiggy', category: 'Food', account: 'HDFC Bank', amount: '-₹620', date: 'Today', type: 'Expense' },
  { merchant: 'Salary Credit', category: 'Income', account: 'Salary Account', amount: '+₹85,000', date: '2 Aug', type: 'Income' },
  { merchant: 'Rahul Settlement', category: 'Collect', account: 'UPI', amount: '+₹1,200', date: '3 Aug', type: 'Settlement' },
  { merchant: 'Netflix', category: 'Subscriptions', account: 'Credit Card', amount: '-₹649', date: 'Tomorrow', type: 'Bill' },
  { merchant: 'Mutual Fund SIP', category: 'Investments', account: 'Zerodha', amount: '-₹10,000', date: '5 Aug', type: 'Investment' },
];

const goalsSeed = [
  { name: 'Emergency Fund', progress: 42, remaining: '₹1,16,000', projected: '8 months', color: 'from-emerald-400 to-green-500' },
  { name: 'MacBook Fund', progress: 35, remaining: '₹97,500', projected: '6 months', color: 'from-violet-500 to-fuchsia-500' },
  { name: 'Parents', progress: 40, remaining: '₹36,000', projected: '4 months', color: 'from-amber-300 to-orange-500' },
  { name: 'Travel', progress: 18, remaining: '₹82,000', projected: '10 months', color: 'from-sky-400 to-indigo-500' },
  { name: 'Investments', progress: 40, remaining: '₹1,80,000', projected: '1 year', color: 'from-teal-400 to-emerald-500' },
];

export default function FinanceScreen({ onOpenToto: _onOpenToto }: FinanceScreenProps) {
  const [detailView, setDetailView] = useState<DetailView>(null);
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedUnknown, setSelectedUnknown] = useState<Record<string, string>>({});
  const [unknownCustomCategory, setUnknownCustomCategory] = useState<Record<string, string>>({});
  const [newGoal, setNewGoal] = useState('');
  const [goals, setGoals] = useState(goalsSeed);
  const [financeCategories, setFinanceCategories] = useState(categories);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [financeEvents, setFinanceEvents] = useState<FinanceEvent[]>(readFinanceEvents);
  const [customAccounts, setCustomAccounts] = useState<typeof accounts>([]);
  const [newAccountName, setNewAccountName] = useState('');
  const [newAccountInstitution, setNewAccountInstitution] = useState('');
  const [newAccountType, setNewAccountType] = useState('Bank Account');
  const [newAccountBalance, setNewAccountBalance] = useState('');

  useEffect(() => {
    const syncFinanceEvents = () => setFinanceEvents(readFinanceEvents());
    window.addEventListener('mynd-finance-events-updated', syncFinanceEvents);
    window.addEventListener('storage', syncFinanceEvents);
    return () => {
      window.removeEventListener('mynd-finance-events-updated', syncFinanceEvents);
      window.removeEventListener('storage', syncFinanceEvents);
    };
  }, []);

  const baseAccounts = useMemo(() => [...accounts, ...customAccounts], [customAccounts]);

  const accountCards = useMemo(() => baseAccounts.map(account => {
    const dynamicBalance = financeEvents.reduce((total, event) => {
      if (event.accountId !== account.id) return total;
      if (account.id === 'zerodha' && event.category === 'Investments') return total + event.amount;
      return event.type === 'income' ? total + event.amount : total - event.amount;
    }, account.baseBalance);

    return { ...account, balance: formatAccountBalance(account.id, dynamicBalance) };
  }), [baseAccounts, financeEvents]);

  const displayCategories = useMemo(() => {
    const knownCategories = financeCategories.map(category => {
      const addedSpend = financeEvents
        .filter(event => event.type === 'expense' && event.category === category.name)
        .reduce((total, event) => total + event.amount, 0);

      return { ...category, spent: category.spent + addedSpend };
    });
    const missingCategories = Array.from(new Set(financeEvents.map(event => event.category)))
      .filter(category => category !== 'Income' && !knownCategories.some(item => item.name === category))
      .map(category => ({
        name: category,
        spent: financeEvents.filter(event => event.category === category).reduce((total, event) => total + event.amount, 0),
        percent: 0,
        icon: '＋',
        color: 'from-violet-500 to-indigo-500',
        largest: 'Added through Toto',
        avg: 'Learning',
        high: 'Learning',
        low: 'Learning',
      }));

    return [...knownCategories, ...missingCategories];
  }, [financeCategories, financeEvents]);

  const allTransactions = useMemo(() => [
    ...financeEvents.map(event => ({
      merchant: event.merchant,
      category: event.category,
      account: baseAccounts.find(account => account.id === event.accountId)?.name || 'MYnd Account',
      amount: `${event.type === 'income' ? '+' : '-'}₹${event.amount.toLocaleString('en-IN')}`,
      date: 'Added via Toto',
      type: event.type === 'income' ? 'Income' : event.category === 'Investments' ? 'Investment' : 'Expense',
    })),
    ...transactions,
  ], [financeEvents, baseAccounts]);

  const filteredTransactions = useMemo(() => allTransactions.filter(item => {
    const matchQuery = `${item.merchant} ${item.category} ${item.account} ${item.type}`.toLowerCase().includes(query.toLowerCase());
    const matchFilter = selectedFilter === 'All' || item.category === selectedFilter || item.account === selectedFilter || item.type === selectedFilter;
    return matchQuery && matchFilter;
  }), [allTransactions, query, selectedFilter]);

  const addGoal = (event: FormEvent) => {
    event.preventDefault();
    if (!newGoal.trim()) return;
    setGoals(prev => [...prev, { name: newGoal, progress: 0, remaining: 'Target pending', projected: 'Toto will estimate', color: 'from-violet-500 to-indigo-500' }]);
    setNewGoal('');
  };

  const addCategory = (event: FormEvent) => {
    event.preventDefault();
    const name = newCategoryName.trim();
    if (!name) return;

    setFinanceCategories(prev => [
      ...prev,
      {
        name,
        spent: 0,
        percent: 0,
        icon: '＋',
        color: 'from-violet-500 to-indigo-500',
        largest: 'Not learned yet',
        avg: '₹0',
        high: '₹0',
        low: '₹0',
      },
    ]);
    setNewCategoryName('');
  };

  const addAccount = (event: FormEvent) => {
    event.preventDefault();
    const name = newAccountName.trim();
    const institution = newAccountInstitution.trim();
    const balance = Number(newAccountBalance.replace(/,/g, ''));
    if (!name || !institution || Number.isNaN(balance)) return;

    setCustomAccounts(prev => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name,
        institution,
        balance: formatAccountBalance('custom', balance),
        baseBalance: balance,
        type: newAccountType,
        tint: 'from-violet-500 to-fuchsia-600',
      },
    ]);
    setNewAccountName('');
    setNewAccountInstitution('');
    setNewAccountBalance('');
  };

  if (detailView) {
    return <FinanceDetail detailView={detailView} onBack={() => setDetailView(null)} query={query} setQuery={setQuery} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} filteredTransactions={filteredTransactions} categoryList={displayCategories} accountList={accountCards} />;
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] pb-36 text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.18),transparent_34%),radial-gradient(circle_at_90%_18%,rgba(16,185,129,0.07),transparent_28%)]" />

      <section className="relative mx-4 mt-4 overflow-hidden rounded-[36px] border border-violet-400/15 bg-gradient-to-b from-[#211747] via-[#13101f] to-[#0d0b12] p-6 shadow-2xl shadow-violet-950/40">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
        <FloatingMoney />
        <div className="relative z-10">
          <p className="font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-violet-200/70">Financial operating system</p>
          <h1 className="font-heading mt-3 max-w-sm text-3xl font-extrabold leading-tight text-white">Your money, connected and understood.</h1>
          <p className="font-insight mt-3 max-w-sm text-sm leading-relaxed text-zinc-300">Accounts, commitments, goals and patterns in one calm command center.</p>
        </div>
        <div className="no-scrollbar relative z-10 mt-6 flex gap-4 overflow-x-auto pb-1">
          {accountCards.map(account => (
            <button key={account.id} onClick={() => setDetailView({ type: 'account', id: account.id })} className="group min-w-[286px] text-left transition active:scale-[0.98]">
              <div className={`relative aspect-[1.58/1] overflow-hidden rounded-[28px] bg-gradient-to-br ${account.tint} p-[1px] shadow-2xl shadow-black/40`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.24),transparent_26%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.18),transparent_28%)]" />
                <div className="absolute -right-10 top-8 h-28 w-28 rounded-full border border-white/15" />
                <div className="absolute -right-4 top-14 h-16 w-16 rounded-full border border-white/10" />
                <div className="relative flex h-full flex-col justify-between rounded-[27px] bg-black/35 p-5 backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <AccountVector id={account.id} type={account.type} />
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-wider text-white/75">{account.type}</span>
                  </div>
                  <div>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">{account.institution}</p>
                    <p className="font-heading mt-1 text-lg font-bold text-white">{account.name}</p>
                    <p className="font-heading mt-3 text-3xl font-extrabold tracking-tight text-white">{account.balance}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-body text-[10px] font-semibold tracking-[0.18em] text-white/45">••••  {account.id.toUpperCase().slice(0, 4)}</span>
                      <span className="font-body text-[10px] font-bold text-white/65 transition group-hover:text-white">OPEN →</span>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))}
          <form onSubmit={addAccount} className="min-w-[286px] rounded-[28px] border border-dashed border-violet-300/25 bg-violet-500/10 p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-500/15 text-violet-100">＋</div>
              <div>
                <p className="font-heading text-sm font-bold text-white">Add Account</p>
                <p className="font-body text-[10px] text-zinc-500">Bank, cash, card or investment</p>
              </div>
            </div>
            <div className="space-y-2">
              <input value={newAccountName} onChange={event => setNewAccountName(event.target.value)} placeholder="Account name" className="w-full rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-white placeholder:text-zinc-600 focus:border-violet-500/50" />
              <input value={newAccountInstitution} onChange={event => setNewAccountInstitution(event.target.value)} placeholder="Institution" className="w-full rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-white placeholder:text-zinc-600 focus:border-violet-500/50" />
              <div className="grid grid-cols-2 gap-2">
                <select value={newAccountType} onChange={event => setNewAccountType(event.target.value)} className="rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-zinc-300 focus:border-violet-500/50">
                  <option>Bank Account</option>
                  <option>Cash</option>
                  <option>Credit Card</option>
                  <option>Investment Account</option>
                </select>
                <input value={newAccountBalance} onChange={event => setNewAccountBalance(event.target.value)} placeholder="Balance" className="rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-white placeholder:text-zinc-600 focus:border-violet-500/50" />
              </div>
              <button className="w-full rounded-xl bg-violet-600 py-2 font-body text-xs font-bold text-white active:scale-[0.98]">Add account</button>
            </div>
          </form>
        </div>
      </section>

      <FinanceSection title="Financial Snapshot" icon="◈" helper="Tap to open">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {snapshotCards.map((card, index) => (
            <button key={card.id} onClick={() => setDetailView({ type: 'snapshot', id: card.id })} className="animate-fade-up rounded-[24px] border border-white/[0.05] bg-[#121215] p-4 text-left shadow-xl transition hover:border-violet-400/25 hover:bg-[#171720] active:scale-[0.98]" style={{ animationDelay: `${index * 70}ms` }}>
              <div className={`mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${card.tone} font-heading text-xs font-black text-white shadow-lg shadow-black/30`}>{card.icon}</div>
              <p className="font-body text-[10px] font-bold uppercase tracking-wider text-zinc-500">{card.label}</p>
              <p className="font-heading mt-1 text-xl font-extrabold text-white">{card.value}</p>
              <p className="font-body mt-1 text-[10px] leading-relaxed text-zinc-500">{card.helper}</p>
            </button>
          ))}
        </div>
      </FinanceSection>

      {/* Toto financial summary now lives in the global side button. */}

      <FinanceSection title="Spending Categories" icon="✨" helper="Tap category">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {displayCategories.map((category, index) => (
            <button key={category.name} onClick={() => setDetailView({ type: 'category', name: category.name })} className="animate-fade-up rounded-[24px] border border-white/[0.04] bg-[#121215] p-4 text-left shadow-xl transition hover:border-violet-400/25 hover:bg-[#171720] active:scale-[0.98]" style={{ animationDelay: `${index * 45}ms` }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.04] text-lg">{category.icon}</span>
              <h3 className="font-heading mt-3 text-sm font-bold text-white">{category.name}</h3>
              <p className="font-heading mt-1 text-lg font-extrabold text-white">₹{category.spent.toLocaleString('en-IN')}</p>
              <p className="font-body text-[10px] text-zinc-500">{category.percent}% of spending</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full bg-gradient-to-r ${category.color}`} style={{ width: `${Math.min(category.percent * 2, 100)}%` }} /></div>
            </button>
          ))}
          <form onSubmit={addCategory} className="rounded-[24px] border border-dashed border-violet-400/25 bg-violet-500/10 p-4 shadow-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/15 text-lg text-violet-100">＋</div>
            <h3 className="font-heading mt-3 text-sm font-bold text-white">Add Category</h3>
            <p className="font-body mt-1 text-[10px] leading-relaxed text-zinc-500">Create a category Toto should learn from now.</p>
            <input
              value={newCategoryName}
              onChange={event => setNewCategoryName(event.target.value)}
              placeholder="Eg. Pets, Gifts"
              className="mt-3 w-full rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-white placeholder:text-zinc-600 focus:border-violet-500/50"
            />
            <button className="mt-2 w-full rounded-xl bg-violet-600 px-3 py-2 font-body text-xs font-bold text-white active:scale-[0.98]">Add</button>
          </form>
        </div>
      </FinanceSection>

      <FinanceSection title="Money Flow" icon="〰️" helper="Simple flow">
        <div className="rounded-[30px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ['Income', '₹85,000', 'from-emerald-400 to-green-500'],
              ['Major expenses', '₹41,500', 'from-rose-400 to-pink-500'],
              ['Investments', '₹12,000', 'from-violet-400 to-indigo-500'],
              ['Remaining', '₹31,500', 'from-sky-400 to-cyan-500'],
            ].map(([label, value, tone], index) => (
              <div key={label} className="relative rounded-2xl border border-white/[0.04] bg-white/[0.03] p-4 text-center">
                {index > 0 && <span className="absolute -left-3 top-1/2 hidden -translate-y-1/2 text-violet-300 sm:block">→</span>}
                <div className={`mx-auto mb-3 h-2 w-16 rounded-full bg-gradient-to-r ${tone}`} />
                <p className="font-body text-[10px] font-bold uppercase tracking-wider text-zinc-500">{label}</p><p className="font-heading mt-1 text-xl font-extrabold text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </FinanceSection>

      <FinanceSection title="Financial Goals" icon="🎯" helper="AI guided">
        <div className="rounded-[30px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="mb-5 rounded-2xl border border-emerald-400/15 bg-emerald-500/10 p-4">
            <p className="font-insight text-sm font-semibold text-emerald-100">You have ₹8,000 remaining this month.</p>
            <p className="font-body mt-1 text-xs text-zinc-400">Would you like to allocate it to your Emergency Fund?</p>
            <div className="mt-3 flex gap-2"><button className="rounded-full bg-emerald-500 px-4 py-2 font-body text-xs font-bold text-black">Allocate ₹8,000</button><button className="rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 font-body text-xs font-bold text-zinc-400">Later</button></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {goals.map(goal => (
              <div key={goal.name} className="rounded-2xl border border-white/[0.04] bg-white/[0.03] p-4">
                <div className="flex items-start justify-between gap-3"><div><h3 className="font-heading text-sm font-bold text-white">{goal.name}</h3><p className="font-body mt-1 text-[10px] text-zinc-500">Remaining {goal.remaining} · {goal.projected}</p></div><span className="font-heading text-sm font-bold text-violet-200">{goal.progress}%</span></div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className={`h-full rounded-full bg-gradient-to-r ${goal.color}`} style={{ width: `${goal.progress}%` }} /></div>
              </div>
            ))}
          </div>
          <form onSubmit={addGoal} className="mt-4 flex gap-2 border-t border-white/[0.04] pt-4"><input value={newGoal} onChange={event => setNewGoal(event.target.value)} placeholder="Create a new money goal..." className="min-w-0 flex-1 rounded-2xl border border-white/[0.04] bg-[#18181c] px-4 py-3 font-body text-sm text-white placeholder:text-zinc-600 focus:border-violet-500/50" /><button className="rounded-2xl bg-violet-600 px-4 font-heading text-xs font-bold text-white">Add</button></form>
        </div>
      </FinanceSection>

      <FinanceSection title="Search & Filters" icon="🔎" helper="Global search"><TransactionSearch query={query} setQuery={setQuery} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} /></FinanceSection>

      <FinanceSection title="Recent Activity" icon="🧾" helper="Latest only">
        <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="mb-4 flex items-center justify-between"><p className="font-body text-xs text-zinc-500">A small preview of recent money movement.</p><button onClick={() => setDetailView({ type: 'transactions' })} className="rounded-full bg-violet-500/15 px-3 py-1 font-body text-[10px] font-bold text-violet-200">View All</button></div>
          <TransactionList items={filteredTransactions.slice(0, 4)} />
        </div>
      </FinanceSection>

      <FinanceSection title="Unknown Transactions Learning" icon="🧩" helper="Teach MYnd">
        <div className="space-y-4 rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <p className="font-insight text-sm leading-relaxed text-zinc-300">I could not categorize these payments. Teach me once and I will understand similar transactions better.</p>
          {[
            ['UPI-430', 'UPI ₹430', 'Unknown Merchant'],
            ['ABC-620', '₹620', 'Merchant ABC'],
          ].map(([id, amount, merchant]) => (
            <div key={id} className="rounded-2xl border border-white/[0.03] bg-white/[0.03] p-4">
              <div className="flex items-center justify-between"><div><p className="font-heading text-sm font-bold text-white">{amount}</p><p className="font-body mt-1 text-xs text-zinc-500">{merchant}</p></div><span className="font-body text-[10px] font-bold text-violet-300">{selectedUnknown[id] || 'Unlearned'}</span></div>
              <div className="mt-3 flex flex-wrap gap-2">{['Travel', 'Friend Payment', 'Party Expense', 'Business Expense', 'Shopping'].map(option => <button key={option} onClick={() => setSelectedUnknown(prev => ({ ...prev, [id]: option }))} className={`rounded-full border px-3 py-1.5 font-body text-[10px] font-bold transition ${selectedUnknown[id] === option ? 'border-violet-400/30 bg-violet-500/20 text-violet-100' : 'border-white/[0.05] bg-white/[0.03] text-zinc-500'}`}>{option}</button>)}</div>
              <div className="mt-3 flex gap-2 border-t border-white/[0.04] pt-3">
                <input
                  value={unknownCustomCategory[id] || ''}
                  onChange={event => setUnknownCustomCategory(prev => ({ ...prev, [id]: event.target.value }))}
                  placeholder="Type your category..."
                  className="min-w-0 flex-1 rounded-xl border border-white/[0.04] bg-[#18181c] px-3 py-2 font-body text-xs text-white placeholder:text-zinc-600 focus:border-violet-500/50"
                />
                <button
                  type="button"
                  onClick={() => {
                    const value = (unknownCustomCategory[id] || '').trim();
                    if (!value) return;
                    setSelectedUnknown(prev => ({ ...prev, [id]: value }));
                    setUnknownCustomCategory(prev => ({ ...prev, [id]: '' }));
                  }}
                  className="rounded-xl bg-violet-600 px-3 py-2 font-body text-xs font-bold text-white active:scale-[0.98]"
                >
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>
      </FinanceSection>

      <FinanceSection title="Investment Commitments" icon="🌱" helper="Consistency watched">
        <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl">
          <div className="mb-4 rounded-2xl border border-amber-400/15 bg-amber-500/10 p-4"><p className="font-insight text-sm font-semibold text-amber-100">You skipped emergency fund contribution this month.</p><p className="font-body mt-1 text-xs text-zinc-400">Toto can remind you after salary day next month.</p></div>
          <TransactionList items={[{ merchant: 'Mutual Fund SIP', category: 'Investments', account: 'Zerodha', amount: '₹10,000', date: 'completed', type: 'Investment' }, { merchant: 'Stocks', category: 'Investments', account: 'Zerodha', amount: '₹5,000', date: 'planned', type: 'Investment' }, { merchant: 'Emergency Savings', category: 'Savings', account: 'HDFC Bank', amount: '₹3,000', date: 'missed', type: 'Saving' }]} />
        </div>
      </FinanceSection>
    </main>
  );
}

function FinanceDetail({ detailView, onBack, query, setQuery, selectedFilter, setSelectedFilter, filteredTransactions, categoryList, accountList }: { detailView: Exclude<DetailView, null>; onBack: () => void; query: string; setQuery: (value: string) => void; selectedFilter: string; setSelectedFilter: (value: string) => void; filteredTransactions: typeof transactions; categoryList: typeof categories; accountList: typeof accounts }) {
  const title = detailView.type === 'account' ? accounts.find(account => account.id === detailView.id)?.name || 'Account' : detailView.type === 'category' ? `${detailView.name} Details` : detailView.type === 'transactions' ? 'Transaction History' : snapshotCards.find(card => card.id === detailView.id)?.label || 'Details';
  return <main className="relative min-h-screen overflow-hidden bg-[#09090B] pb-36 text-white"><div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.18),transparent_34%)]" /><section className="relative mx-4 mt-4 rounded-[34px] border border-violet-400/15 bg-gradient-to-b from-[#211747] to-[#101014] p-5 shadow-2xl shadow-violet-950/40"><button onClick={onBack} className="mb-5 rounded-full border border-white/[0.06] bg-white/[0.04] px-4 py-2 font-body text-xs font-bold text-zinc-300">← Back</button><p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-violet-200/70">Finance detail</p><h1 className="font-heading mt-2 text-3xl font-extrabold text-white">{title}</h1></section>{detailView.type === 'category' && <CategoryDetail name={detailView.name} categoryList={categoryList} />}{detailView.type === 'account' && <AccountDetail id={detailView.id} accountList={accountList} />}{detailView.type === 'snapshot' && <SnapshotDetail id={detailView.id} />}{detailView.type === 'transactions' && <FinanceSection title="Searchable History" icon="🔎" helper="All transactions"><TransactionSearch query={query} setQuery={setQuery} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} /><div className="mt-4 rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl"><TransactionList items={filteredTransactions} /></div></FinanceSection>}</main>;
}

function CategoryDetail({ name, categoryList }: { name: string; categoryList: typeof categories }) {
  const category = categoryList.find(item => item.name === name) || { name, spent: 0, percent: 0, icon: '＋', color: 'from-violet-500 to-indigo-500', largest: 'Not learned yet', avg: '₹0', high: '₹0', low: '₹0' };
  return <><FinanceSection title="Current Month" icon={category.icon} helper={`${category.percent}% of spend`}><div className="rounded-[30px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl"><p className="font-heading text-4xl font-extrabold text-white">₹{category.spent.toLocaleString('en-IN')}</p><div className="mt-5 h-32 rounded-2xl border border-white/[0.04] bg-white/[0.03] p-4"><svg viewBox="0 0 320 100" className="h-full w-full overflow-visible"><path d="M5 75 C45 72 70 45 105 54 C145 66 165 24 205 36 C244 48 270 30 315 18" fill="none" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" /><path d="M5 75 C45 72 70 45 105 54 C145 66 165 24 205 36 C244 48 270 30 315 18 L315 100 L5 100 Z" fill="rgba(139,92,246,0.14)" /></svg></div></div></FinanceSection><FinanceSection title="Merchant Breakdown" icon="🏷️" helper="Largest merchant"><div className="grid gap-3 sm:grid-cols-2">{['Swiggy', 'Zomato', 'Blinkit', 'Cafe Coffee Day'].map((merchant, index) => <div key={merchant} className="rounded-2xl border border-white/[0.04] bg-[#121215] p-4"><p className="font-heading text-sm font-bold text-white">{merchant}</p><p className="font-body mt-1 text-xs text-zinc-500">{index === 0 ? 'Largest merchant' : `${8 - index} transactions`}</p><p className="font-heading mt-3 text-xl font-extrabold text-white">₹{(category.spent / (index + 2)).toFixed(0)}</p></div>)}</div></FinanceSection><FinanceSection title="Category Intelligence" icon="🧠" helper="Monthly insights"><div className="grid gap-3 sm:grid-cols-4">{[['Largest merchant', category.largest], ['Average transaction', category.avg], ['Highest expense', category.high], ['Lowest expense', category.low]].map(([label, value]) => <MetricCard key={label} label={label} value={value} />)}</div></FinanceSection><FinanceSection title="Transaction History" icon="🧾" helper={name}><div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl"><TransactionList items={transactions.filter(item => item.category === name).length ? transactions.filter(item => item.category === name) : transactions.slice(0, 3)} /></div></FinanceSection></>;
}

function AccountDetail({ id, accountList }: { id: string; accountList: typeof accounts }) { const account = accountList.find(item => item.id === id) || accountList[0]; return <><FinanceSection title="Account Overview" icon="🏦" helper={account.type}><div className={`rounded-[30px] bg-gradient-to-br ${account.tint} p-[1px] shadow-xl`}><div className="rounded-[29px] bg-black/45 p-5 backdrop-blur-xl"><p className="font-body text-[10px] font-bold uppercase tracking-wider text-white/60">{account.institution}</p><p className="font-heading mt-2 text-4xl font-extrabold text-white">{account.balance}</p><p className="font-body mt-2 text-xs text-white/55">Complete account detail with recent money movement.</p></div></div></FinanceSection><FinanceSection title="Transaction History" icon="🧾" helper="This account"><div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl"><TransactionList items={transactions} /></div></FinanceSection></>; }

function SnapshotDetail({ id }: { id: 'net-worth' | 'collect' | 'pay' | 'upcoming' }) { if (id === 'net-worth') return <FinanceSection title="Asset Allocation" icon="◈" helper="Net worth"><AllocationGrid /></FinanceSection>; if (id === 'collect') return <FinanceSection title="Settlements" icon="🤝" helper="Money to collect"><SettlementCards /></FinanceSection>; if (id === 'pay') return <FinanceSection title="Liabilities" icon="↗" helper="Money to pay"><LiabilityCards /></FinanceSection>; return <FinanceSection title="Upcoming Payments" icon="⏳" helper="By type"><UpcomingPaymentGroups /></FinanceSection>; }

function TransactionSearch({ query, setQuery, selectedFilter, setSelectedFilter }: { query: string; setQuery: (value: string) => void; selectedFilter: string; setSelectedFilter: (value: string) => void }) { const filters = ['All', 'Food', 'Investments', 'HDFC Bank', 'Credit Card', 'Expense', 'Income', 'Bill']; return <div className="rounded-[28px] border border-white/[0.04] bg-[#121215] p-5 shadow-xl"><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search merchant, category, person, month, account, transaction..." className="w-full rounded-2xl border border-white/[0.04] bg-[#18181c] px-4 py-3 font-body text-sm text-white placeholder:text-zinc-600 focus:border-violet-500/50" /><div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">{filters.map(filter => <button key={filter} onClick={() => setSelectedFilter(filter)} className={`shrink-0 rounded-full border px-3 py-1.5 font-body text-[10px] font-bold ${selectedFilter === filter ? 'border-violet-400/30 bg-violet-500/20 text-violet-100' : 'border-white/[0.05] bg-white/[0.03] text-zinc-500'}`}>{filter}</button>)}</div></div>; }

function TransactionList({ items }: { items: typeof transactions }) { return <div className="space-y-3">{items.map(item => <div key={`${item.merchant}-${item.date}`} className="flex items-center justify-between rounded-2xl border border-white/[0.03] bg-white/[0.03] p-4"><div><p className="font-heading text-sm font-bold text-white">{item.merchant}</p><p className="font-body mt-1 text-xs text-zinc-500">{item.category} · {item.account} · {item.date}</p></div><p className={`font-heading text-sm font-extrabold ${item.amount.startsWith('+') ? 'text-emerald-300' : 'text-white'}`}>{item.amount}</p></div>)}</div>; }

function MetricCard({ label, value }: { label: string; value: string }) { return <div className="rounded-2xl border border-white/[0.04] bg-[#121215] p-4"><p className="font-body text-[10px] font-bold uppercase tracking-wider text-zinc-500">{label}</p><p className="font-heading mt-2 text-lg font-extrabold text-white">{value}</p></div>; }
function AllocationGrid() { return <div className="grid gap-3 sm:grid-cols-2">{[['Savings', '₹1.42L'], ['Investments', '₹6.84L'], ['Cash', '₹8,400'], ['Credit Card Debt', '-₹24,500']].map(([label, value]) => <MetricCard key={label} label={label} value={value} />)}</div>; }
function SettlementCards() { return <div className="grid gap-3 sm:grid-cols-3">{[['Rahul', '₹2,000', 'Trip settlement'], ['Flatmate', '₹3,500', 'Shared rent'], ['Dinner split', '₹1,200', 'Weekend dinner']].map(([name, amount, note]) => <div key={name} className="rounded-[24px] border border-white/[0.04] bg-[#121215] p-4"><p className="font-heading text-sm font-bold text-white">{name}</p><p className="font-heading mt-2 text-2xl font-extrabold text-amber-300">{amount}</p><p className="font-body mt-1 text-xs text-zinc-500">{note}</p></div>)}</div>; }
function LiabilityCards() { return <div className="grid gap-3 sm:grid-cols-3">{[['Credit card', '₹24,500', 'Due in 5 days'], ['Friend split', '₹2,400', 'To pay'], ['Insurance', '₹6,000', 'Next week']].map(([name, amount, note]) => <div key={name} className="rounded-[24px] border border-white/[0.04] bg-[#121215] p-4"><p className="font-heading text-sm font-bold text-white">{name}</p><p className="font-heading mt-2 text-2xl font-extrabold text-rose-300">{amount}</p><p className="font-body mt-1 text-xs text-zinc-500">{note}</p></div>)}</div>; }
function UpcomingPaymentGroups() { return <div className="grid gap-3 sm:grid-cols-2">{['Recurring Payments', 'Rent', 'Subscriptions', 'Bills', 'Credit Cards', 'EMIs'].map((label, index) => <div key={label} className="rounded-[24px] border border-white/[0.04] bg-[#121215] p-4"><p className="font-heading text-sm font-bold text-white">{label}</p><p className="font-heading mt-2 text-xl font-extrabold text-white">₹{[2400, 18000, 1268, 3100, 24500, 8500][index].toLocaleString('en-IN')}</p><p className="font-body mt-1 text-xs text-zinc-500">Open payment detail</p></div>)}</div>; }

function formatAccountBalance(accountId: string, balance: number) {
  if (accountId === 'amex') return `₹${Math.abs(balance).toLocaleString('en-IN')} due`;
  return `₹${balance.toLocaleString('en-IN')}`;
}

function AccountVector({ id, type }: { id: string; type: string }) {
  const isCash = type === 'Cash';
  const isCredit = type === 'Credit Card';
  const isInvestment = type === 'Investment Account' || id === 'zerodha';

  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white/30 to-white/5 shadow-inner backdrop-blur-xl">
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-white drop-shadow-lg">
        {isInvestment ? (
          <>
            <path d="M7 24V14M16 24V8M25 24V11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M6 10L14 6L20 10L26 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
          </>
        ) : isCredit ? (
          <>
            <rect x="5" y="9" width="22" height="14" rx="4" stroke="currentColor" strokeWidth="2.2" />
            <path d="M6 14H26" stroke="currentColor" strokeWidth="2.2" />
            <path d="M10 20H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          </>
        ) : isCash ? (
          <>
            <rect x="6" y="10" width="20" height="14" rx="4" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="16" cy="17" r="3" stroke="currentColor" strokeWidth="2" opacity="0.8" />
            <path d="M8 14C11 14 11 12 11 11M24 20C21 20 21 22 21 23" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          </>
        ) : (
          <>
            <path d="M5 13L16 6L27 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 14V24M14 14V24M20 14V24M26 24H6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}

function FinanceSection({ title, icon, helper, children }: { title: string; icon: string; helper: string; children: ReactNode }) { return <section className="relative px-4 mt-8"><div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><span className="text-lg">{icon}</span><h2 className="font-heading text-lg font-bold text-white">{title}</h2></div><span className="font-body text-[10px] font-semibold uppercase tracking-wider text-zinc-500">{helper}</span></div>{children}</section>; }

function FloatingMoney() { return <div className="pointer-events-none absolute inset-0 overflow-hidden">{[['₹', 'left-[12%] top-[18%]', '0s'], ['%', 'right-[18%] top-[38%]', '1s'], ['₹', 'left-[44%] bottom-[18%]', '2s']].map(([symbol, position, delay]) => <span key={`${symbol}-${position}`} className={`absolute ${position} animate-slow-float font-heading text-lg font-black text-violet-200/20`} style={{ animationDelay: delay }}>{symbol}</span>)}</div>; }
export type FinanceEventType = 'expense' | 'income';

export interface FinanceEvent {
  id: string;
  type: FinanceEventType;
  amount: number;
  category: string;
  merchant: string;
  accountId: string;
  text: string;
  createdAt: number;
}

const FINANCE_EVENTS_KEY = 'mynd:finance:events';

export function readFinanceEvents(): FinanceEvent[] {
  if (typeof window === 'undefined') return [];

  try {
    const saved = window.localStorage.getItem(FINANCE_EVENTS_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved) as FinanceEvent[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addFinanceEvent(event: Omit<FinanceEvent, 'id' | 'createdAt'>) {
  if (typeof window === 'undefined') return;

  const nextEvent: FinanceEvent = {
    ...event,
    id: `finance-${Date.now()}`,
    createdAt: Date.now(),
  };
  const nextEvents = [nextEvent, ...readFinanceEvents()].slice(0, 50);
  window.localStorage.setItem(FINANCE_EVENTS_KEY, JSON.stringify(nextEvents));
  window.dispatchEvent(new CustomEvent('mynd-finance-events-updated'));
}

export function parseFinanceMessage(message: string): Omit<FinanceEvent, 'id' | 'createdAt'> | null {
  const text = message.trim();
  const lower = text.toLowerCase();
  const amountMatch = lower.match(/(?:₹|rs\.?|inr)?\s*(\d+(?:,\d{3})*(?:\.\d+)?)/i);
  if (!amountMatch) return null;

  const amount = Number(amountMatch[1].replace(/,/g, ''));
  if (!amount || Number.isNaN(amount)) return null;

  const isIncome = /(salary|credited|received|income|bonus|got paid|salary credited|credit received)/i.test(lower);
  const isExpense = /(spent|spend|paid|bought|purchase|expense|cost|pay|invested|invest|sip|increased my sip|increased sip)/i.test(lower);
  if (!isIncome && !isExpense) return null;

  const category = isIncome ? 'Income' : normalizeFinanceCategory(lower);

  return {
    type: isIncome ? 'income' : 'expense',
    amount,
    category,
    merchant: 'Added through Toto',
    accountId: inferAccountId(lower, category),
    text,
  };
}

function inferAccountId(text: string, category: string) {
  if (/(cash|wallet|physical money)/i.test(text)) return 'cash';
  if (/(credit card|amex|card)/i.test(text)) return 'amex';
  if (/(zerodha|stock|stocks|sip|mutual fund|investment|invested|invest)/i.test(text) || category === 'Investments') return 'zerodha';
  return 'hdfc';
}

function normalizeFinanceCategory(text: string) {
  if (/(food|foods|grocery|groceries|swiggy|zomato|restaurant|coffee|dinner|lunch)/i.test(text)) return 'Food';
  if (/(travel|uber|ola|cab|metro|train|flight|fuel)/i.test(text)) return 'Travel';
  if (/(shopping|amazon|myntra|clothes|shirt|shoes)/i.test(text)) return 'Shopping';
  if (/(rent|landlord|flat)/i.test(text)) return 'Rent';
  if (/(bill|wifi|electricity|water|utility|utilities)/i.test(text)) return 'Bills';
  if (/(netflix|spotify|subscription|prime)/i.test(text)) return 'Subscriptions';
  if (/(health|medicine|doctor|pharmacy|gym)/i.test(text)) return 'Health';
  if (/(movie|entertainment|party|game|concert)/i.test(text)) return 'Entertainment';
  if (/(course|book|education|learning|class)/i.test(text)) return 'Education';
  if (/(sip|investment|invest|mutual fund|stock|stocks)/i.test(text)) return 'Investments';
  return 'Uncategorized';
}
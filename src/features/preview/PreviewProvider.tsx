import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';

export type Message = { id: number; text: string; author: 'partner' | 'self'; reacted?: boolean; reply?: string; date?: string };
export type Memory = { id: number; title: string; note: string; date: string; sample?: boolean; sourceMessageId?: number };
export type LetterDecoration = 'rose' | 'dusk' | 'sage' | 'sand';
export type Letter = { id: number; title: string; body: string; openOn?: string; decoration?: LetterDecoration; sample?: boolean };
export type LetterDraft = { title: string; body: string; openOn?: string; decoration: LetterDecoration };
type ChatDraft = { text: string; reply?: string };
type PreviewState = {
  displayName: string;
  setDisplayName: (name: string) => void;
  letterDraft: LetterDraft | null;
  setLetterDraft: (draft: LetterDraft | null) => void;
  getChatDraft: () => ChatDraft;
  updateChatDraft: (draft: Partial<ChatDraft>) => void;
  clearChatDraft: () => void;
  messages: Message[];
  memories: Memory[];
  letters: Letter[];
  addMessage: (text: string, reply?: string) => void;
  toggleReaction: (id: number) => void;
  deleteMessage: (id: number) => void;
  addMemory: (title: string, note: string, date?: string) => void;
  saveMessageMemory: (message: Message, text: string) => void;
  updateMemory: (id: number, title: string, note: string, date: string) => void;
  addLetter: (title: string, body: string, openOn?: string, decoration?: LetterDecoration) => void;
};

const PreviewContext = createContext<PreviewState | null>(null);

export function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
}

export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function displayDate(value: string, locale: 'en' | 'bn') {
  if (!validDate(value)) return value;
  return new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-US', {
    month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'));
}

// Newest dates appear first. IDs keep same-day entries in creation order.
export function sortMemories(items: Memory[]) {
  return [...items].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
}

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [displayName, setDisplayName] = useState('');
  const [letterDraft, setLetterDraft] = useState<LetterDraft | null>(null);
  const chatDraft = useRef<ChatDraft>({ text: '' });
  const getChatDraft = useCallback(() => chatDraft.current, []);
  const updateChatDraft = useCallback((draft: Partial<ChatDraft>) => {
    chatDraft.current = { ...chatDraft.current, ...draft };
  }, []);
  const clearChatDraft = useCallback(() => { chatDraft.current = { text: '' }; }, []);
  const nextMessageId = useRef(3);
  const nextMemoryId = useRef(2);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, author: 'partner', text: 'I loved our walk by the water today.', date: '2026-06-14' },
    { id: 2, author: 'self', text: 'Me too. Let’s remember this one.', date: '2026-06-14' },
  ]);
  const [memories, setMemories] = useState<Memory[]>([
    { id: 1, title: 'An afternoon by the water', note: 'A slow walk, golden light, and nowhere else to be.', date: '2026-06-14', sample: true },
  ]);
  const [letters, setLetters] = useState<Letter[]>([
    { id: 1, title: 'For a quiet morning', body: 'I hope this reminds you how much I enjoy our everyday moments.', sample: true },
  ]);

  const addMessage = useCallback((text: string, reply?: string) => {
    const id = nextMessageId.current++;
    const date = localDate();
    setMessages((items) => [...items, { id, author: 'self', text, reply, date }]);
  }, []);
  const toggleReaction = useCallback((id: number) => {
    setMessages((items) => items.map((item) => item.id === id ? { ...item, reacted: !item.reacted } : item));
  }, []);
  const deleteMessage = useCallback((id: number) => {
    setMessages((items) => items.filter((item) => item.id !== id || item.author !== 'self'));
  }, []);
  const addMemory = useCallback((title: string, note: string, date = localDate()) => {
    const id = nextMemoryId.current++;
    setMemories((items) => sortMemories([{ id, title, note, date }, ...items]));
  }, []);
  const saveMessageMemory = useCallback((message: Message, text: string) => {
    const id = nextMemoryId.current++;
    const title = text.length > 72 ? text.slice(0, 72).trimEnd() + '…' : text;
    setMemories((items) => items.some((item) => item.sourceMessageId === message.id) ? items :
      sortMemories([{ id, title, note: text, date: message.date ?? localDate(), sourceMessageId: message.id }, ...items]));
  }, []);
  const updateMemory = useCallback((id: number, title: string, note: string, date: string) => {
    setMemories((items) => sortMemories(items.map((item) => item.id === id
      ? { id, title, note, date, sourceMessageId: item.sourceMessageId } : item)));
  }, []);
  const addLetter = useCallback((title: string, body: string, openOn?: string, decoration: LetterDecoration = 'rose') => {
    setLetters((items) => [{ id: (items[0]?.id ?? 0) + 1, title, body, openOn, decoration }, ...items]);
  }, []);
  const value = useMemo(() => ({
    displayName, setDisplayName, letterDraft, setLetterDraft, getChatDraft, updateChatDraft, clearChatDraft, messages, memories, letters,
    addMessage, toggleReaction, deleteMessage, addMemory, saveMessageMemory, updateMemory, addLetter,
  }), [displayName, letterDraft, getChatDraft, updateChatDraft, clearChatDraft, messages, memories, letters, addMessage, toggleReaction,
    deleteMessage, addMemory, saveMessageMemory, updateMemory, addLetter]);

  return (
    <PreviewContext.Provider value={value}>
      {children}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const value = useContext(PreviewContext);
  if (!value) throw new Error('usePreview must be used within PreviewProvider');
  return value;
}


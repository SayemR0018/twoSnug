import { en, type Catalog } from '@/src/ui/i18n/en';

export const bn = {
  tabs: {
    home: 'ঘর',
    chat: 'আলাপ',
    memories: 'স্মৃতি',
    us: 'আমরা',
  },
  empty: {
    title: 'এখনো কিছু নেই',
    body: 'এই জায়গাটি এখন ফাঁকা।',
  },
  states: {
    loading: 'লোড হচ্ছে',
    error: 'কিছু একটা গড়বড় হয়েছে',
    offline: 'আপনি অফলাইনে আছেন',
  },
  notFound: {
    title: 'এই স্ক্রিনটি নেই',
    body: 'ফিরে গিয়ে আবার চেষ্টা করুন।',
    action: 'ফিরে যান',
  },
} satisfies Catalog<typeof en>;

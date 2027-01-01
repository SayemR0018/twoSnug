import type { Letter, Memory, Message } from '@/src/features/preview/PreviewProvider';
import type { usePreviewText } from '@/src/ui/i18n/preview';

type Translate = ReturnType<typeof usePreviewText>;

export function messageLabel(message: Message, t: Translate) {
  return message.id === 1 ? t('sampleMessage') : message.id === 2 ? t('sampleReply') : message.text;
}

export function memoryLabels(memory: Memory, t: Translate) {
  return memory.sample
    ? { title: t('memoryTitle'), note: t('memoryNote') }
    : { title: memory.title, note: memory.note };
}

export function letterLabels(letter: Letter, t: Translate) {
  return letter.sample
    ? { title: t('letterTitle'), body: t('letterBody') }
    : { title: letter.title, body: letter.body };
}

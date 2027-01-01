import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { displayDate, usePreview } from '@/src/features/preview/PreviewProvider';
import { messageLabel } from '@/src/features/preview/previewLabels';
import { Action, Avatar, Card, Copy, Feedback, Field, row } from '@/src/ui/components/Primitives';
import { PageHeading, useSpaceScroll } from '@/src/ui/components/SpaceLayout';
import { useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';

export function ChatContent() {
  const t = usePreviewText();
  const { colors } = useTheme();
  const { locale } = useI18n();
  const scrollToEnd = useSpaceScroll();
  const { displayName, messages, memories, addMessage, toggleReaction, deleteMessage, saveMessageMemory } = usePreview();
  const savedMessages = useMemo(() => new Set(memories.map((memory) => memory.sourceMessageId)), [memories]);
  const [draft, setDraft] = useState('');
  const [reply, setReply] = useState<string>();
  const [deleting, setDeleting] = useState<number>();
  const [invalid, setInvalid] = useState(false);
  const send = () => {
    if (!draft.trim()) { setInvalid(true); return; }
    addMessage(draft.trim(), reply);
    setDraft(''); setReply(undefined); setInvalid(false);
    scrollToEnd();
  };
  return <>
    <PageHeading title={t('chatTitle')} subtitle={t('chatBody')} />
    <Card style={s.thread}>
      <View style={[row, s.person, { borderColor: colors.line }]}>
        <Avatar name={t('partner')} />
        <View><Copy kind="heading">{t('partner')}</Copy><Copy kind="small" muted>{t('preview')}</Copy></View>
      </View>
      {messages.length === 0 ? <Copy muted>{t('noMessages')}</Copy> : null}
      {messages.map((message, index) => {
        const text = messageLabel(message, t);
        const date = message.date ? displayDate(message.date, locale) : t('sampleDate');
        const previous = messages[index - 1];
        const previousDate = previous?.date ? displayDate(previous.date, locale) : t('sampleDate');
        const saved = savedMessages.has(message.id);
        return <View key={message.id} style={s.messageGroup}>
          {index === 0 || date !== previousDate ? <Copy kind="label" muted style={s.date}>{date}</Copy> : null}
          <View style={[s.message, message.author === 'self' && s.self]}>
            <View style={[s.bubble, { backgroundColor: message.author === 'self' ? colors.soft : colors.background }]}>
              <Copy kind="small" muted>{message.author === 'self' ? displayName || t('self') : t('partner')}</Copy>
              {message.reply ? <View style={[s.quote, { borderColor: colors.primary }]}>
                <Copy kind="small" muted>{message.reply}</Copy>
              </View> : null}
              <Copy>{text}</Copy>
              {message.reacted ? <Copy kind="small" color={colors.primary}>♥</Copy> : null}
            </View>
            <View style={[row, s.messageActions]}>
              <Pressable accessibilityRole="button" onPress={() => { setReply(text); scrollToEnd(); }} style={s.tap}>
                <Copy kind="small" color={colors.primary}>{t('reply')}</Copy>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityState={{ selected: !!message.reacted }}
                onPress={() => toggleReaction(message.id)} style={s.tap}>
                <Copy kind="small" color={colors.primary}>{t('react')}</Copy>
              </Pressable>
              <Pressable accessibilityRole="button" accessibilityState={{ disabled: saved }} disabled={saved}
                onPress={() => saveMessageMemory(message, text)} style={s.tap}>
                <Copy kind="small" color={colors.primary}>{saved ? t('memorySaved') : t('saveMemory')}</Copy>
              </Pressable>
              {message.author === 'self' ? <Pressable accessibilityRole="button"
                onPress={() => setDeleting(message.id)} style={s.tap}>
                <Copy kind="small" color={colors.primary}>{t('delete')}</Copy>
              </Pressable> : null}
            </View>
            {deleting === message.id ? <View style={s.confirm}>
              <Copy kind="small">{t('deleteConfirm')}</Copy>
              <View style={[row, s.messageActions]}>
                <Action label={t('delete')} onPress={() => { deleteMessage(message.id); setDeleting(undefined); }} />
                <Action secondary label={t('cancel')} onPress={() => setDeleting(undefined)} />
              </View>
            </View> : null}
          </View>
        </View>;
      })}
    </Card>
    <Card style={s.composer}>
      {reply ? <View style={[row, s.reply]}>
        <View style={{ flex: 1 }}><Copy kind="small" muted>{t('replying')}</Copy><Copy kind="small">{reply}</Copy></View>
        <Action secondary label={t('cancel')} onPress={() => setReply(undefined)} />
      </View> : null}
      <Field accessibilityLabel={t('messagePlaceholder')} placeholder={t('messagePlaceholder')}
        value={draft} onChangeText={(value) => { setDraft(value); setInvalid(false); }}
        onFocus={scrollToEnd} multiline />
      {invalid ? <Feedback>{t('requiredMessage')}</Feedback> : null}
      <Action label={t('send')} icon="arrow" onPress={send} />
      <Copy kind="small" muted>{t('sampleNotice')}</Copy>
    </Card>
  </>;
}

const s = StyleSheet.create({
  thread: { padding: 22, gap: 12 },
  person: { gap: 12, paddingBottom: 16, borderBottomWidth: 1 },
  messageGroup: { gap: 6 },
  date: { alignSelf: 'center', marginVertical: 6 },
  message: { alignSelf: 'flex-start', maxWidth: '90%', gap: 2 },
  self: { alignSelf: 'flex-end' },
  bubble: { borderRadius: 18, padding: 14, gap: 4 },
  quote: { borderLeftWidth: 2, paddingLeft: 10 },
  messageActions: { gap: 12, flexWrap: 'wrap' },
  confirm: { gap: 8 },
  tap: { minHeight: 44, justifyContent: 'center' },
  composer: { padding: 20, gap: 12 },
  reply: { gap: 10 },
});

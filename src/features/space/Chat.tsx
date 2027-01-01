import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { displayDate, usePreview } from '@/src/features/preview/PreviewProvider';
import { messageLabel } from '@/src/features/preview/previewLabels';
import { Action, Avatar, Card, Copy, Feedback, Field, TextAction, row } from '@/src/ui/components/Primitives';
import { PageHeading, SpaceLayout, useSpaceScroll } from '@/src/ui/components/SpaceLayout';
import { useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';

export function ChatContent({ inSpaceLayout = false }: { inSpaceLayout?: boolean }) {
  const { getChatDraft, updateChatDraft } = usePreview();
  const [reply, setReply] = useState<string | undefined>(() => getChatDraft().reply);
  const changeReply = (value?: string) => {
    updateChatDraft({ reply: value });
    setReply(value);
  };
  const thread = <ChatThread onReply={changeReply} />;
  const composer = <ChatComposer reply={reply} onCancelReply={() => changeReply(undefined)} />;
  return inSpaceLayout ? <SpaceLayout active="chat" footer={composer}>{thread}</SpaceLayout> : <>{thread}{composer}</>;
}

function ChatThread({ onReply }: { onReply: (text: string) => void }) {
  const t = usePreviewText();
  const { colors } = useTheme();
  const { locale } = useI18n();
  const { displayName, messages, memories, toggleReaction, deleteMessage, saveMessageMemory } = usePreview();
  const savedMessages = useMemo(() => new Set(memories.map((memory) => memory.sourceMessageId)), [memories]);
  const [deleting, setDeleting] = useState<number>();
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
              <TextAction label={t('reply')} onPress={() => onReply(text)} />
              <TextAction label={t('react')} selected={!!message.reacted} onPress={() => toggleReaction(message.id)} />
              <TextAction label={saved ? t('memorySaved') : t('saveMemory')} disabled={saved}
                onPress={() => saveMessageMemory(message, text)} />
              {message.author === 'self' ? <TextAction label={t('delete')} onPress={() => setDeleting(message.id)} /> : null}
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
  </>;
}

function ChatComposer({ reply, onCancelReply }: { reply?: string; onCancelReply: () => void }) {
  const t = usePreviewText();
  const scrollToEnd = useSpaceScroll();
  const { addMessage, getChatDraft, updateChatDraft, clearChatDraft } = usePreview();
  const [draft, setDraft] = useState(() => getChatDraft().text);
  const [invalid, setInvalid] = useState(false);
  const send = () => {
    if (!draft.trim()) { setInvalid(true); return; }
    addMessage(draft.trim(), reply);
    clearChatDraft();
    setDraft(''); onCancelReply(); setInvalid(false); scrollToEnd();
  };
  return <View style={s.composer}>
      {reply ? <View style={[row, s.reply]}>
        <View style={{ flex: 1 }}><Copy kind="small" muted>{t('replying')}</Copy><Copy kind="small" numberOfLines={2}>{reply}</Copy></View>
        <Action secondary label={t('cancel')} onPress={onCancelReply} />
      </View> : null}
      <View style={s.composeRow}>
        <Field accessibilityLabel={t('messagePlaceholder')} placeholder={t('messagePlaceholder')}
          value={draft} onChangeText={(value) => {
            updateChatDraft({ text: value }); setDraft(value); setInvalid(false);
          }}
          onFocus={scrollToEnd} multiline style={s.input} />
        <Action label={t('send')} icon="arrow" onPress={send} />
      </View>
      {invalid ? <Feedback tone="error">{t('requiredMessage')}</Feedback> : null}
    </View>;
}

const s = StyleSheet.create({
  thread: { padding: 22, gap: 12, width: '100%', maxWidth: 800, alignSelf: 'center' },
  person: { gap: 12, paddingBottom: 16, borderBottomWidth: 1 },
  messageGroup: { gap: 6 },
  date: { alignSelf: 'center', marginVertical: 6 },
  message: { alignSelf: 'flex-start', maxWidth: '90%', gap: 2 },
  self: { alignSelf: 'flex-end' },
  bubble: { borderRadius: 18, padding: 14, gap: 4 },
  quote: { borderLeftWidth: 2, paddingLeft: 10 },
  messageActions: { gap: 2, flexWrap: 'wrap' },
  confirm: { gap: 8 },
  composer: { gap: 8, width: '100%', maxWidth: 800, alignSelf: 'center' },
  composeRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  input: { flex: 1, maxHeight: 110, textAlignVertical: 'top' },
  reply: { gap: 10 },
});

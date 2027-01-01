import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { usePreview } from '@/src/features/preview/PreviewProvider';
import { Action, Copy, Feedback, LabeledField } from '@/src/ui/components/Primitives';
import { usePreviewText } from '@/src/ui/i18n/preview';

export function FirstLetterDraft() {
  const t = usePreviewText();
  const { letterDraft, setLetterDraft } = usePreview();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [saved, setSaved] = useState(false);
  const start = () => {
    setTitle(letterDraft?.title ?? ''); setBody(letterDraft?.body ?? '');
    setInvalid(false); setSaved(false); setEditing(true);
  };
  const save = () => {
    if (!title.trim() && !body.trim()) { setInvalid(true); return; }
    setLetterDraft({ title, body, openOn: letterDraft?.openOn, decoration: letterDraft?.decoration ?? 'rose' });
    setEditing(false); setInvalid(false); setSaved(true);
  };
  return <View style={s.section}>
    <Copy kind="small" muted>{t('draftHint')}</Copy>
    {editing ? <>
      <LabeledField label={t('letterName')} value={title} onChangeText={(value) => { setTitle(value); setInvalid(false); }} />
      <LabeledField label={t('letterText')} value={body} multiline onChangeText={(value) => { setBody(value); setInvalid(false); }} />
      {invalid ? <Feedback tone="error">{t('draftRequired')}</Feedback> : null}
      <View style={s.actions}>
        <Action label={t('saveDraft')} onPress={save} />
        <Action secondary label={t('cancel')} onPress={() => setEditing(false)} />
      </View>
    </> : <Action secondary label={letterDraft ? t('continueDraft') : t('draftFirst')} icon="edit" onPress={start} />}
    {saved ? <Feedback tone="success">{t('draftSaved')}</Feedback> : null}
  </View>;
}

const s = StyleSheet.create({
  section: { gap: 10 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});

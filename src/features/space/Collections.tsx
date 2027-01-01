import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { displayDate, localDate, usePreview, validDate, type LetterDecoration, type Memory } from '@/src/features/preview/PreviewProvider';
import { letterLabels, memoryLabels } from '@/src/features/preview/previewLabels';
import { LetterCover, StationeryMark, StationeryPicker } from '@/src/features/space/LetterStationery';
import { Action, Card, Copy, Feedback, Icon, LabeledField } from '@/src/ui/components/Primitives';
import { Reveal } from '@/src/ui/components/Reveal';
import { PageHeading, useSpaceScrollToTop } from '@/src/ui/components/SpaceLayout';
import { useResponsiveWidth } from '@/src/ui/components/useResponsiveWidth';
import { Landscape } from '@/src/ui/components/Visuals';
import { useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';
import { fonts } from '@/src/ui/theme/tokens';

type MemoryForm = { id?: number; title: string; note: string; date: string };
type FormError = 'requiredTitle' | 'requiredBody' | 'invalidDate' | 'draftRequired';

function MemoryArtwork({ memory }: { memory: Memory }) {
  const { colors } = useTheme();
  if (memory.sample) return <Landscape />;
  return <View style={[s.textCover, { backgroundColor: colors.soft }]}>
    <Icon name="memories" color={colors.primary} size={34} />
  </View>;
}

export function MemoriesContent() {
  const t = usePreviewText();
  const scrollToTop = useSpaceScrollToTop();
  const { locale } = useI18n();
  const { memories, addMemory, updateMemory } = usePreview();
  const [form, setForm] = useState<MemoryForm>();
  const [selected, setSelected] = useState<number>();
  const [error, setError] = useState<FormError>();
  const [notice, setNotice] = useState<'memoryAdded' | 'savedChanges'>();
  const detail = memories.find((memory) => memory.id === selected);

  const start = (memory?: Memory) => {
    const labels = memory ? memoryLabels(memory, t) : undefined;
    setForm({ id: memory?.id, title: labels?.title ?? '', note: labels?.note ?? '', date: memory?.date ?? localDate() });
    setSelected(undefined); setError(undefined); setNotice(undefined);
    scrollToTop();
  };
  const save = () => {
    if (!form) return;
    if (!form.title.trim()) { setError('requiredTitle'); return; }
    if (!validDate(form.date)) { setError('invalidDate'); return; }
    if (form.id !== undefined) {
      updateMemory(form.id, form.title.trim(), form.note.trim(), form.date);
      setNotice('savedChanges');
    } else {
      addMemory(form.title.trim(), form.note.trim(), form.date);
      setNotice('memoryAdded');
    }
    setForm(undefined); setError(undefined); scrollToTop();
  };
  return <>
    <PageHeading title={t('memoriesTitle')} subtitle={t('memoriesBody')}
      action={!form && !detail ? <Action label={t('addMemory')} icon="plus" onPress={() => start()} /> : undefined} />
    {notice ? <Feedback tone="success">{t(notice)}</Feedback> : null}
    {form ? <Card style={s.form}>
      <Copy kind="heading" header>{form.id === undefined ? t('addMemory') : t('editMemory')}</Copy>
      <LabeledField label={t('memoryName')} value={form.title}
        onChangeText={(title) => { setForm({ ...form, title }); setError(undefined); }} />
      <LabeledField label={t('memoryCaption')} value={form.note} multiline
        onChangeText={(note) => setForm({ ...form, note })} />
      <LabeledField label={t('memoryDate')} value={form.date} autoCapitalize="none"
        onChangeText={(date) => { setForm({ ...form, date }); setError(undefined); }} />
      {error ? <Feedback tone="error">{t(error)}</Feedback> : null}
      <View style={s.actions}>
        <Action label={form.id === undefined ? t('save') : t('saveChanges')} onPress={save} />
        <Action secondary label={t('cancel')} onPress={() => {
          setSelected(form.id); setForm(undefined); setError(undefined); scrollToTop();
        }} />
      </View>
    </Card> : null}
    {detail ? <Card style={s.detailCard}>
      <MemoryArtwork memory={detail} />
      <View style={s.details}>
        <Copy kind="label" muted>{t('memoryDetails')}</Copy>
        <Copy kind="heading" header>{memoryLabels(detail, t).title}</Copy>
        <Copy kind="small" muted>{displayDate(detail.date, locale)}</Copy>
        {memoryLabels(detail, t).note ? <Copy>{memoryLabels(detail, t).note}</Copy> : null}
        <View style={s.actions}>
          <Action label={t('edit')} icon="edit" onPress={() => start(detail)} />
          <Action secondary label={t('backToMemories')} icon="back" onPress={() => { setSelected(undefined); scrollToTop(); }} />
        </View>
      </View>
    </Card> : null}
    {!form && !detail ? <Copy kind="label" muted>{t('timeline')}</Copy> : null}
    {!form && !detail && (memories.length ? <View style={s.grid}>
      {memories.map((memory) => <Card key={memory.id} style={s.tile}>
        <MemoryArtwork memory={memory} />
        <View style={s.details}>
          <Copy kind="label" muted>{displayDate(memory.date, locale)}</Copy>
          <Copy kind="heading" header>{memoryLabels(memory, t).title}</Copy>
          {memoryLabels(memory, t).note ? <Copy muted numberOfLines={3}>{memoryLabels(memory, t).note}</Copy> : null}
          <Action secondary label={t('view')} icon="arrow" onPress={() => {
            setSelected(memory.id); setForm(undefined); setNotice(undefined); scrollToTop();
          }} />
        </View>
      </Card>)}
    </View> : <Card style={s.form}>
      <Copy muted>{t('emptyBody')}</Copy>
      <Action label={t('noMemories')} icon="plus" onPress={() => start()} />
    </Card>)}
  </>;
}

export function LettersContent() {
  const t = usePreviewText();
  const scrollToTop = useSpaceScrollToTop();
  const { locale } = useI18n();
  const { colors } = useTheme();
  const width = useResponsiveWidth();
  const { letters, addLetter, letterDraft, setLetterDraft } = usePreview();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [date, setDate] = useState('');
  const [decoration, setDecoration] = useState<LetterDecoration>('rose');
  const [error, setError] = useState<FormError>();
  const [opened, setOpened] = useState<number>();
  const [saved, setSaved] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const start = () => {
    setTitle(letterDraft?.title ?? ''); setBody(letterDraft?.body ?? '');
    setDate(letterDraft?.openOn ?? ''); setDecoration(letterDraft?.decoration ?? 'rose');
    setError(undefined); setEditing(true); setSaved(false); setDraftSaved(false);
    setOpened(undefined); setDiscarding(false); scrollToTop();
  };
  const save = () => {
    if (!title.trim()) { setError('requiredTitle'); return; }
    if (!body.trim()) { setError('requiredBody'); return; }
    if (date && !validDate(date)) { setError('invalidDate'); return; }
    addLetter(title.trim(), body.trim(), date || undefined, decoration);
    setLetterDraft(null);
    setTitle(''); setBody(''); setDate(''); setDecoration('rose'); setError(undefined); setEditing(false); setSaved(true); scrollToTop();
  };
  const cancel = () => {
    setEditing(false); setTitle(''); setBody(''); setDate(''); setDecoration('rose'); setError(undefined); scrollToTop();
  };
  const saveDraft = () => {
    if (!title.trim() && !body.trim()) { setError('draftRequired'); return; }
    if (date && !validDate(date)) { setError('invalidDate'); return; }
    setLetterDraft({ title, body, openOn: date || undefined, decoration });
    cancel(); setDraftSaved(true);
  };
  const today = localDate();
  const reading = letters.find((letter) => letter.id === opened && (!letter.openOn || letter.openOn <= today));
  return <>
    <PageHeading title={t('lettersTitle')} subtitle={t('lettersBody')}
      action={!editing && !reading && !letterDraft ? <Action label={t('writeLetter')} icon="edit" onPress={start} /> : undefined} />
    {saved ? <Feedback tone="success">{t('letterSaved')}</Feedback> : null}
    {draftSaved ? <Feedback tone="success">{t('draftSaved')}</Feedback> : null}
    {editing ? <Card style={s.form}>
      <Copy kind="heading" header>{t('writeLetter')}</Copy>
      <LabeledField label={t('letterName')} value={title}
        onChangeText={(value) => { setTitle(value); setError(undefined); }} />
      <LabeledField label={t('letterText')} value={body} multiline style={[s.letterInput, {
        fontFamily: locale === 'bn' ? fonts.bangla : fonts.heading,
      }]}
        onChangeText={(value) => { setBody(value); setError(undefined); }} />
      <LabeledField label={t('openDate')} value={date} autoCapitalize="none"
        onChangeText={(value) => { setDate(value); setError(undefined); }} />
      <StationeryPicker value={decoration} onChange={setDecoration} />
      {error ? <Feedback tone="error">{t(error)}</Feedback> : null}
      <View style={s.actions}>
        <Action label={t('save')} onPress={save} />
        <Action secondary label={t('saveDraft')} onPress={saveDraft} />
        <Action secondary label={t('cancel')} onPress={cancel} />
      </View>
    </Card> : null}
    {letterDraft && !editing && !reading ? <Card style={s.form}>
      <StationeryMark design={letterDraft.decoration} />
      <Copy kind="label" muted>{t('draftLabel')}</Copy>
      <Copy kind="heading">{letterDraft.title || t('draftLabel')}</Copy>
      <View style={s.actions}>
        <Action label={t('continueDraft')} onPress={start} />
        <Action secondary label={t('discardDraft')} onPress={() => setDiscarding(true)} />
      </View>
      {discarding ? <View style={s.actions}>
        <Action label={t('discardDraft')} onPress={() => { setLetterDraft(null); setDiscarding(false); setDraftSaved(false); }} />
        <Action secondary label={t('cancel')} onPress={() => setDiscarding(false)} />
      </View> : null}
    </Card> : null}
    {reading ? <Reveal><Card style={s.reader}>
      <StationeryMark design={reading.decoration ?? 'rose'} />
      <Copy kind="label" muted>{t('letterReading')}</Copy>
      <Copy kind="title" header>{letterLabels(reading, t).title}</Copy>
      <View style={[s.readerRule, { backgroundColor: colors.line }]} />
      <Copy style={s.readerBody}>{letterLabels(reading, t).body}</Copy>
      <Action secondary label={t('close')} icon="back" onPress={() => { setOpened(undefined); scrollToTop(); }} />
    </Card></Reveal> : !editing ? <Copy kind="label" muted>{t('collection')}</Copy> : null}
    {!reading && !editing && (letters.length ? <View style={s.grid}>{letters.map((letter) => {
      const locked = !!letter.openOn && letter.openOn > today;
      const labels = letterLabels(letter, t);
      return <Card key={letter.id} style={width >= 600 ? s.letterTile : s.letterMobile}>
        <LetterCover design={letter.decoration ?? 'rose'} />
        <View style={s.details}>
          <Copy kind="heading" header>{labels.title}</Copy>
          {letter.openOn ? <Copy kind="small" muted>{t('opens')} {displayDate(letter.openOn, locale)}</Copy> : null}
          {!locked ? <Action secondary label={t('read')} onPress={() => { setOpened(letter.id); scrollToTop(); }} /> : null}
        </View>
      </Card>;
    })}</View> : <Card style={s.form}><Copy muted>{t('emptyBody')}</Copy>
      {!letterDraft ? <Action label={t('noLetters')} onPress={start} /> : null}</Card>)}
  </>;
}

const s = StyleSheet.create({
  form: { padding: 20, gap: 14, width: '100%', maxWidth: 720, alignSelf: 'flex-start' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  tile: { flexGrow: 1, flexBasis: 270, maxWidth: 520 },
  details: { padding: 20, gap: 10 },
  detailCard: { width: '100%', maxWidth: 680 },
  textCover: { height: 158, alignItems: 'center', justifyContent: 'center' },
  letterTile: { flexGrow: 1, flexBasis: 270, maxWidth: 520 },
  letterMobile: { width: '100%' },
  letterInput: { minHeight: 160, fontSize: 18, lineHeight: 28, textAlignVertical: 'top' },
  reader: { padding: 28, gap: 18, width: '100%', maxWidth: 720 },
  readerRule: { height: 1, width: '100%' },
  readerBody: { fontSize: 18, lineHeight: 30 },
});


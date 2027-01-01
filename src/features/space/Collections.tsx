import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { displayDate, localDate, usePreview, validDate, type Memory } from '@/src/features/preview/PreviewProvider';
import { letterLabels, memoryLabels } from '@/src/features/preview/previewLabels';
import { Action, Card, Copy, Feedback, Icon, LabeledField } from '@/src/ui/components/Primitives';
import { Reveal } from '@/src/ui/components/Reveal';
import { PageHeading } from '@/src/ui/components/SpaceLayout';
import { Landscape } from '@/src/ui/components/Visuals';
import { useI18n } from '@/src/ui/i18n';
import { usePreviewText } from '@/src/ui/i18n/preview';
import { useTheme } from '@/src/ui/theme/ThemeProvider';

type MemoryForm = { id?: number; title: string; note: string; date: string };
type FormError = 'requiredTitle' | 'requiredBody' | 'invalidDate';

function MemoryArtwork({ memory }: { memory: Memory }) {
  const { colors } = useTheme();
  if (memory.sample) return <Landscape />;
  return <View style={[s.textCover, { backgroundColor: colors.soft }]}>
    <Icon name="memories" color={colors.primary} size={34} />
  </View>;
}

export function MemoriesContent() {
  const t = usePreviewText();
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
    setForm(undefined); setError(undefined);
  };
  return <>
    <PageHeading title={t('memoriesTitle')} subtitle={t('memoriesBody')}
      action={!form ? <Action label={t('addMemory')} icon="plus" onPress={() => start()} /> : undefined} />
    {notice ? <Feedback>{t(notice)}</Feedback> : null}
    {form ? <Card style={s.form}>
      <Copy kind="heading" header>{form.id === undefined ? t('addMemory') : t('editMemory')}</Copy>
      <LabeledField label={t('memoryName')} value={form.title}
        onChangeText={(title) => { setForm({ ...form, title }); setError(undefined); }} />
      <LabeledField label={t('memoryCaption')} value={form.note} multiline
        onChangeText={(note) => setForm({ ...form, note })} />
      <LabeledField label={t('memoryDate')} value={form.date} autoCapitalize="none"
        onChangeText={(date) => { setForm({ ...form, date }); setError(undefined); }} />
      {error ? <Feedback>{t(error)}</Feedback> : null}
      <View style={s.actions}>
        <Action label={form.id === undefined ? t('save') : t('saveChanges')} onPress={save} />
        <Action secondary label={t('cancel')} onPress={() => { setForm(undefined); setError(undefined); }} />
      </View>
    </Card> : null}
    {detail ? <Card style={s.detailCard}>
      <MemoryArtwork memory={detail} />
      <View style={s.details}>
        <Copy kind="label" muted>{t('memoryDetails')}</Copy>
        <Copy kind="heading" header>{memoryLabels(detail, t).title}</Copy>
        <Copy kind="small" muted>{displayDate(detail.date, locale)}</Copy>
        <Copy>{memoryLabels(detail, t).note}</Copy>
        <View style={s.actions}>
          <Action label={t('edit')} icon="edit" onPress={() => start(detail)} />
          <Action secondary label={t('close')} onPress={() => setSelected(undefined)} />
        </View>
      </View>
    </Card> : null}
    <Copy kind="label" muted>{t('timeline')}</Copy>
    {memories.length ? <View style={s.grid}>
      {memories.map((memory) => <Card key={memory.id} style={s.tile}>
        <MemoryArtwork memory={memory} />
        <View style={s.details}>
          <Copy kind="label" muted>{displayDate(memory.date, locale)}</Copy>
          <Copy kind="heading" header>{memoryLabels(memory, t).title}</Copy>
          <Copy muted>{memoryLabels(memory, t).note}</Copy>
          <Action secondary label={t('view')} icon="arrow" onPress={() => {
            setSelected(memory.id); setForm(undefined); setNotice(undefined);
          }} />
        </View>
      </Card>)}
    </View> : <Card style={s.form}>
      <Copy muted>{t('emptyBody')}</Copy>
      <Action label={t('noMemories')} icon="plus" onPress={() => start()} />
    </Card>}
  </>;
}

export function LettersContent() {
  const t = usePreviewText();
  const { locale } = useI18n();
  const { colors } = useTheme();
  const { letters, addLetter } = usePreview();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState<FormError>();
  const [opened, setOpened] = useState<number>();
  const [saved, setSaved] = useState(false);
  const save = () => {
    if (!title.trim()) { setError('requiredTitle'); return; }
    if (!body.trim()) { setError('requiredBody'); return; }
    if (date && !validDate(date)) { setError('invalidDate'); return; }
    addLetter(title.trim(), body.trim(), date || undefined);
    setTitle(''); setBody(''); setDate(''); setError(undefined); setEditing(false); setSaved(true);
  };
  const cancel = () => {
    setEditing(false); setTitle(''); setBody(''); setDate(''); setError(undefined);
  };
  const today = localDate();
  const reading = letters.find((letter) => letter.id === opened && (!letter.openOn || letter.openOn <= today));
  return <>
    <PageHeading title={t('lettersTitle')} subtitle={t('lettersBody')}
      action={!editing ? <Action label={t('writeLetter')} icon="edit" onPress={() => {
        setEditing(true); setSaved(false); setOpened(undefined);
      }} /> : undefined} />
    {saved ? <Feedback>{t('letterSaved')}</Feedback> : null}
    {editing ? <Card style={s.form}>
      <Copy kind="heading" header>{t('writeLetter')}</Copy>
      <LabeledField label={t('letterName')} value={title}
        onChangeText={(value) => { setTitle(value); setError(undefined); }} />
      <LabeledField label={t('letterText')} value={body} multiline style={s.letterInput}
        onChangeText={(value) => { setBody(value); setError(undefined); }} />
      <LabeledField label={t('openDate')} value={date} autoCapitalize="none"
        onChangeText={(value) => { setDate(value); setError(undefined); }} />
      {error ? <Feedback>{t(error)}</Feedback> : null}
      <View style={s.actions}>
        <Action label={t('save')} onPress={save} />
        <Action secondary label={t('cancel')} onPress={cancel} />
      </View>
    </Card> : null}
    {reading ? <Reveal><Card style={s.reader}>
      <Copy kind="label" muted>{t('letterReading')}</Copy>
      <Copy kind="title" header>{letterLabels(reading, t).title}</Copy>
      <View style={[s.readerRule, { backgroundColor: colors.line }]} />
      <Copy style={s.readerBody}>{letterLabels(reading, t).body}</Copy>
      <Action secondary label={t('close')} icon="back" onPress={() => setOpened(undefined)} />
    </Card></Reveal> : <Copy kind="label" muted>{t('collection')}</Copy>}
    {!reading && (letters.length ? letters.map((letter) => {
      const locked = !!letter.openOn && letter.openOn > today;
      const labels = letterLabels(letter, t);
      return <Card key={letter.id} style={s.letter}>
        <View style={s.letterIcon}><Icon name="letters" color={colors.primary} size={26} /></View>
        <Copy kind="heading" header>{labels.title}</Copy>
        {letter.openOn ? <Copy kind="small" muted>{t('opens')} {displayDate(letter.openOn, locale)}</Copy> : null}
        {!locked ? <Action secondary label={t('read')} onPress={() => setOpened(letter.id)} /> : null}
      </Card>;
    }) : <Card style={s.form}><Copy muted>{t('emptyBody')}</Copy>
      <Action label={t('noLetters')} onPress={() => { setEditing(true); setSaved(false); }} /></Card>)}
  </>;
}

const s = StyleSheet.create({
  form: { padding: 20, gap: 14 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  tile: { flexGrow: 1, flexBasis: 270, maxWidth: 520 },
  details: { padding: 20, gap: 10 },
  detailCard: { width: '100%', maxWidth: 680 },
  textCover: { height: 158, alignItems: 'center', justifyContent: 'center' },
  letter: { padding: 24, gap: 12, maxWidth: 720, width: '100%' },
  letterIcon: { alignSelf: 'flex-start' },
  letterInput: { minHeight: 140, textAlignVertical: 'top' },
  reader: { padding: 28, gap: 18, width: '100%', maxWidth: 720 },
  readerRule: { height: 1, width: '100%' },
  readerBody: { fontSize: 18, lineHeight: 30 },
});


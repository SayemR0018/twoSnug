import { fireEvent, render } from '@testing-library/react-native';

import { Text } from 'react-native';

import { PreviewProvider, sortMemories, usePreview } from '@/src/features/preview/PreviewProvider';
import { LettersContent, MemoriesContent } from '@/src/features/space/Collections';
import { FirstLetterDraft } from '@/src/features/space/FirstLetterDraft';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

function withProviders(children: React.ReactNode) {
  return <AppThemeProvider scheme="light"><I18nProvider locale="en">
    <PreviewProvider>{children}</PreviewProvider>
  </I18nProvider></AppThemeProvider>;
}

function LetterDesignProbe() {
  const { letters } = usePreview();
  return <Text>{letters[0]?.decoration ?? 'default'}</Text>;
}

describe('preview collections', () => {
  it('orders the timeline by date and then by creation order', () => {
    const items = [
      { id: 3, title: 'Earlier', note: '', date: '2025-12-01' },
      { id: 1, title: 'First', note: '', date: '2026-01-01' },
      { id: 2, title: 'Second', note: '', date: '2026-01-01' },
    ];
    expect(sortMemories(items).map((item) => item.title)).toEqual(['Second', 'First', 'Earlier']);
    expect(items[0]?.title).toBe('Earlier');
  });

  it('opens a focused detail view and returns to the gallery', async () => {
    const view = await render(withProviders(<MemoriesContent />));
    await fireEvent.press(view.getByRole('button', { name: 'View' }));
    expect(view.getByText('Memory details')).toBeTruthy();
    expect(view.queryByRole('button', { name: 'View' })).toBeNull();
    await fireEvent.press(view.getByRole('button', { name: 'Back to memories' }));
    expect(view.getByRole('button', { name: 'View' })).toBeTruthy();
  });
  it('adds a memory to the timeline', async () => {
    const view = await render(withProviders(<MemoriesContent />));
    await fireEvent.press(view.getByRole('button', { name: 'Add memory' }));
    await fireEvent.changeText(view.getByLabelText('Memory title'), 'A Sunday walk');
    await fireEvent.changeText(view.getByLabelText('Add a note'), 'Coffee afterward');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('A Sunday walk')).toBeTruthy();
    expect(view.getByText('Coffee afterward')).toBeTruthy();
  });

  it('keeps a future-dated letter closed', async () => {
    const view = await render(withProviders(<LettersContent />));
    await fireEvent.press(view.getByRole('button', { name: 'Write a letter' }));
    await fireEvent.changeText(view.getByLabelText('Letter title'), 'Later');
    await fireEvent.changeText(view.getByLabelText('Your letter'), 'A note');
    await fireEvent.changeText(view.getByLabelText('Open on (optional, YYYY-MM-DD)'), '9999-12-31');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('Later')).toBeTruthy();
    expect(view.getByText(/Opens/)).toBeTruthy();
    expect(view.queryByText('A note')).toBeNull();
  });

  it('validates and edits a memory', async () => {
    const view = await render(withProviders(<MemoriesContent />));
    await fireEvent.press(view.getByRole('button', { name: 'Add memory' }));
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('Add a title to continue.')).toBeTruthy();
    await fireEvent.press(view.getByRole('button', { name: 'Cancel' }));
    await fireEvent.press(view.getByRole('button', { name: 'View' }));
    await fireEvent.press(view.getByRole('button', { name: 'Edit' }));
    await fireEvent.changeText(view.getByLabelText('Memory title'), 'Our walk');
    await fireEvent.changeText(view.getByLabelText('Memory date (YYYY-MM-DD)'), '2026-02-30');
    await fireEvent.press(view.getByRole('button', { name: 'Save changes' }));
    expect(view.getByText('Enter a valid date in YYYY-MM-DD format.')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Memory date (YYYY-MM-DD)'), '2026-02-28');
    await fireEvent.press(view.getByRole('button', { name: 'Save changes' }));
    expect(view.getByText('Our walk')).toBeTruthy();
    expect(view.getByText('Changes saved in this preview.')).toBeTruthy();
  });

  it('validates a letter and opens the reader', async () => {
    const view = await render(withProviders(<LettersContent />));
    await fireEvent.press(view.getByRole('button', { name: 'Write a letter' }));
    expect(view.queryByText('For a quiet morning')).toBeNull();
    expect(view.queryByText('COLLECTION')).toBeNull();
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('Add a title to continue.')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Letter title'), 'For you');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('Write a letter before saving.')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Your letter'), 'A little note');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    const readers = view.getAllByRole('button', { name: 'Read letter' });
    await fireEvent.press(readers[0]!);
    expect(view.getByText('A little note')).toBeTruthy();
    await fireEvent.press(view.getByRole('button', { name: 'Close' }));
    expect(view.queryByText('A little note')).toBeNull();
  });

  it('keeps the selected stationery with the saved letter', async () => {
    const view = await render(withProviders(<><LettersContent /><LetterDesignProbe /></>));
    await fireEvent.press(view.getByRole('button', { name: 'Write a letter' }));
    await fireEvent.press(view.getByRole('radio', { name: 'Sage' }));
    expect(view.getByRole('radio', { name: 'Sage' }).props.accessibilityState.checked).toBe(true);
    await fireEvent.changeText(view.getByLabelText('Letter title'), 'A note');
    await fireEvent.changeText(view.getByLabelText('Your letter'), 'For you');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('sage')).toBeTruthy();
    await fireEvent.press(view.getAllByRole('button', { name: 'Read letter' })[0]!);
    expect(view.getByText('For you')).toBeTruthy();
  });

  it('resumes the first letter draft from the collection', async () => {
    const view = await render(withProviders(<><FirstLetterDraft /><LettersContent /></>));
    await fireEvent.press(view.getByRole('button', { name: 'Draft a first letter' }));
    await fireEvent.changeText(view.getByLabelText('Letter title'), 'First note');
    await fireEvent.press(view.getByRole('button', { name: 'Save draft' }));
    await fireEvent.press(view.getAllByRole('button', { name: 'Continue draft' }).at(-1)!);
    expect(view.getByDisplayValue('First note')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Your letter'), 'Hello there');
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));
    expect(view.getByText('Letter saved in this preview.')).toBeTruthy();
    expect(view.queryByRole('button', { name: 'Discard draft' })).toBeNull();
  });
});


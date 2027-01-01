import { fireEvent, render } from '@testing-library/react-native';

import { PreviewProvider, usePreview } from '@/src/features/preview/PreviewProvider';
import { HomeContent } from '@/src/features/space/Home';
import { Action } from '@/src/ui/components/Primitives';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => ({ navigate: jest.fn() }),
}));

function PreviewUpdates() {
  const { addMessage, addMemory, addLetter } = usePreview();
  return <Action label="Update preview" onPress={() => {
    addMessage('A new conversation');
    addMemory('A new memory', 'A note', '2026-12-12');
    addLetter('For later', 'Hidden until later', '9999-12-31');
  }} />;
}

describe('dashboard preview', () => {
  it('reflects current state without revealing a future letter', async () => {
    const view = await render(<AppThemeProvider scheme="dark"><I18nProvider locale="en">
      <PreviewProvider><PreviewUpdates /><HomeContent /></PreviewProvider>
    </I18nProvider></AppThemeProvider>);
    await fireEvent.press(view.getByRole('button', { name: 'Update preview' }));
    expect(view.getByText('A new conversation')).toBeTruthy();
    expect(view.getByText('A new memory')).toBeTruthy();
    expect(view.getByText('A letter for later')).toBeTruthy();
    expect(view.queryByText('For later')).toBeNull();
    expect(view.queryByText('Hidden until later')).toBeNull();
  });
});

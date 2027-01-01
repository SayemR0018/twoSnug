import { fireEvent, render } from '@testing-library/react-native';

import { PreviewProvider } from '@/src/features/preview/PreviewProvider';
import { ChatContent } from '@/src/features/space/Chat';
import { UsContent } from '@/src/features/space/Us';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => ({ navigate: jest.fn(), push: jest.fn() }),
}));

describe('preview profile', () => {
  it('validates the name and reflects it in the conversation', async () => {
    const view = await render(<AppThemeProvider scheme="light"><I18nProvider locale="en">
      <PreviewProvider><UsContent /><ChatContent /></PreviewProvider>
    </I18nProvider></AppThemeProvider>);
    await fireEvent.press(view.getByRole('button', { name: 'Edit profile' }));
    await fireEvent.press(view.getByRole('button', { name: 'Save changes' }));
    expect(view.getByText('Enter a display name.')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Display name'), 'Sam');
    await fireEvent.press(view.getByRole('button', { name: 'Save changes' }));
    expect(view.getByText('Profile updated for this preview.')).toBeTruthy();
    expect(view.getAllByText('Sam').length).toBe(2);
  });
});

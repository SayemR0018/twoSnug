import { fireEvent, render } from '@testing-library/react-native';

import { PreviewProvider } from '@/src/features/preview/PreviewProvider';
import { ChatContent } from '@/src/features/space/Chat';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

describe('conversation preview', () => {
  it('validates, replies, sends and deletes a message', async () => {
    const view = await render(<AppThemeProvider scheme="light"><I18nProvider locale="en">
      <PreviewProvider><ChatContent /></PreviewProvider>
    </I18nProvider></AppThemeProvider>);
    await fireEvent.press(view.getByRole('button', { name: 'Send' }));
    expect(view.getByText('Write a message before sending.')).toBeTruthy();
    await fireEvent.press(view.getAllByRole('button', { name: 'Reply' })[0]!);
    expect(view.getByText('Replying to a message')).toBeTruthy();
    await fireEvent.changeText(view.getByLabelText('Write a message…'), 'See you soon');
    await fireEvent.press(view.getByRole('button', { name: 'Send' }));
    expect(view.getByText('See you soon')).toBeTruthy();
    await fireEvent.press(view.getAllByRole('button', { name: 'Delete' }).at(-1)!);
    expect(view.getByText('Delete this sample message?')).toBeTruthy();
    await fireEvent.press(view.getAllByRole('button', { name: 'Delete' }).at(-1)!);
    expect(view.queryByText('See you soon')).toBeNull();
  });
});

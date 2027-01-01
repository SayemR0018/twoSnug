import { render } from '@testing-library/react-native';

import { HomeContent } from '@/src/features/space/Home';
import { PreviewProvider } from '@/src/features/preview/PreviewProvider';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

function renderHome(locale: 'en' | 'bn') {
  return render(
    <AppThemeProvider scheme="light">
      <I18nProvider locale={locale}>
        <PreviewProvider><HomeContent /></PreviewProvider>
      </I18nProvider>
    </AppThemeProvider>,
  );
}

describe('HomeScreen', () => {
  it('renders the Bangla dashboard and sample memory', async () => {
    const view = await renderHome('bn');
    expect(view.getByRole('header', { name: 'আমাদের ছোট্ট জায়গা।' })).toBeTruthy();
    expect(view.getByText('জলের ধারে এক বিকেল')).toBeTruthy();
  });
});
jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => ({ navigate: jest.fn() }),
}));

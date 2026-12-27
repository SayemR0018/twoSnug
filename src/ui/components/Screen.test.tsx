import { render } from '@testing-library/react-native';

import HomeScreen from '@/app/(tabs)/index';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

function renderHome(locale: 'en' | 'bn') {
  return render(
    <AppThemeProvider scheme="light">
      <I18nProvider locale={locale}>
        <HomeScreen />
      </I18nProvider>
    </AppThemeProvider>,
  );
}

describe('HomeScreen', () => {
  it('renders the Bangla title and empty state for a Bangla locale', async () => {
    const view = await renderHome('bn');
    expect(view.getByRole('header', { name: 'ঘর' })).toBeTruthy();
    expect(view.getByText('এখনো কিছু নেই')).toBeTruthy();
  });
});

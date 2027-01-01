import { fireEvent, render } from '@testing-library/react-native';

import { PreviewProvider } from '@/src/features/preview/PreviewProvider';
import { SpaceLayout } from '@/src/ui/components/SpaceLayout';
import { I18nProvider } from '@/src/ui/i18n';
import { AppThemeProvider } from '@/src/ui/theme/ThemeProvider';

const mockNavigate = jest.fn();
let mockWidth = 400;

jest.mock('expo-router', () => ({
  ...jest.requireActual('expo-router'),
  useRouter: () => ({ navigate: mockNavigate }),
}));
jest.mock('@/src/ui/components/useResponsiveWidth', () => ({
  useResponsiveWidth: () => mockWidth,
}));
jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  SafeAreaView: jest.requireActual('react-native').View,
}));

describe('space navigation', () => {
  it.each([400, 800, 1280])('navigates to letters at width %i', async (width) => {
    mockWidth = width;
    mockNavigate.mockClear();
    const view = await render(<AppThemeProvider scheme="light"><I18nProvider locale="en">
      <PreviewProvider><SpaceLayout active="home">{null}</SpaceLayout></PreviewProvider>
    </I18nProvider></AppThemeProvider>);
    await fireEvent.press(view.getByRole('tab', { name: 'Letters' }));
    expect(mockNavigate).toHaveBeenCalledWith('/letters');
    expect(view.getByRole('tab', { name: 'Home' }).props.accessibilityState.selected).toBe(true);
  });

  it('opens settings from the profile shortcut', async () => {
    mockNavigate.mockClear();
    const view = await render(<AppThemeProvider scheme="light"><I18nProvider locale="en">
      <PreviewProvider><SpaceLayout active="home">{null}</SpaceLayout></PreviewProvider>
    </I18nProvider></AppThemeProvider>);
    await fireEvent.press(view.getByRole('button', { name: 'Profile' }));
    expect(mockNavigate).toHaveBeenCalledWith('/us');
  });
});

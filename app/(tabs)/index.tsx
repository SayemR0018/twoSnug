import { Screen } from '@/src/ui/components/Screen';
import { useI18n } from '@/src/ui/i18n';

export default function HomeScreen() {
  const { t } = useI18n();
  return <Screen title={t('tabs.home')} state="empty" />;
}

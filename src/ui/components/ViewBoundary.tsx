import { Component, type ReactNode } from 'react';

import { Action, Card, Copy } from '@/src/ui/components/Primitives';
import { usePreviewText } from '@/src/ui/i18n/preview';

function RetryView({ retry }: { retry: () => void }) {
  const t = usePreviewText();
  return <Card style={{ padding: 20, gap: 12 }}>
    <Copy>{t('viewError')}</Copy>
    <Action label={t('retry')} onPress={retry} />
  </Card>;
}

export class ViewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <RetryView retry={() => this.setState({ failed: false })} />;
    return this.props.children;
  }
}

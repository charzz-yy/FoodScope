import { InfoPlaceholderPage } from '../../../src/components/InfoPlaceholderPage';

interface InfoPagesModuleProps {
  pageType: 'about' | 'mission' | 'impact';
  onGoHome: () => void;
}

/**
 * Hemalatha's Frontend Module:
 * Renders the dedicated /about, /mission, and /impact pages.
 */
export function InfoPagesModule({ pageType, onGoHome }: InfoPagesModuleProps) {
  return <InfoPlaceholderPage pageType={pageType} onGoHome={onGoHome} />;
}

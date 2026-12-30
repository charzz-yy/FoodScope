import { InfoPlaceholderPage } from '../../../src/components/InfoPlaceholderPage';

interface ContactSafetyModuleProps {
  onGoHome: () => void;
}

/**
 * Charan Kumar's Frontend Module:
 * Renders the dedicated /contact page.
 */
export function ContactSafetyModule({ onGoHome }: ContactSafetyModuleProps) {
  return <InfoPlaceholderPage pageType="contact" onGoHome={onGoHome} />;
}

import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { LegalDocKey } from './Footer';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'FoodScope is presented as an informational landing page preview outlining the concept of connecting food donors with charitable institutions and helping surplus food reach livestock care.',
      'No accounts, active submissions, pickup bookings, or legal agreements are processed on this landing page preview. Full terms governing donors, institutions, and cattleherds will accompany future portal development.',
      'Participants in any real-world food sharing remain responsible for checking freshness, proper storage, and compliance with applicable local food safety standards.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'This FoodScope landing page does not collect personal information, store user accounts, operate a database, or run tracking cookies.',
      'Future registration portals at /donor-register and /surplus-register are currently placeholder destinations reserved for upcoming development.',
      'When live registration workflows are introduced in future versions, a complete privacy notice detailing data collection and protection practices will be published here.',
    ],
  },
  safety: {
    title: 'Food Safety Guidelines',
    paragraphs: [
      'Only share freshly prepared, hygienic food for human consumption, kept covered in clean food-grade containers and clearly labeled with preparation time.',
      'Keep food destined for charitable institutions strictly separated from surplus food suitable only for cattle and livestock.',
      'Discard any spoiled, foul-smelling, or improperly stored food rather than donating it.',
    ],
  },
};

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_CONTENT[activeDoc];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142412]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] rounded-[20px] bg-cream-50 p-6 sm:p-8 shadow-2xl ring-1 ring-[#d8e0c9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#dfe5d3] pb-4">
          <h2
            id="legal-modal-title"
            className="font-display text-[22px] font-bold text-forest-900"
          >
            {doc.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-forest-800 hover:bg-sage-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-600"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-3.5 text-[15px] leading-[1.65] text-[#2f412a]">
          {doc.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#365f27] px-6 py-2 text-[14px] font-semibold text-white hover:bg-[#2a4c1d] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

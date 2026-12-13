import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useVelltron } from '../context/VelltronContext';
import { EnquiryForm } from './EnquiryForm';

export function BookingModal() {
  const { bookingModal, closeBookingModal } = useVelltron();

  useEffect(() => {
    if (!bookingModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bookingModal, closeBookingModal]);

  if (!bookingModal) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={bookingModal.title}
      onClick={closeBookingModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <button
          type="button"
          onClick={closeBookingModal}
          aria-label="Close Booking Dialog"
          className="absolute right-4 top-4 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-[#b5892e] hover:text-[#0f1115]"
        >
          <X className="h-5 w-5" />
        </button>

        <EnquiryForm
          key={`${bookingModal.mode}-${bookingModal.defaultService || ''}-${bookingModal.defaultManufacturer || ''}`}
          mode={bookingModal.mode}
          title={bookingModal.title}
          submitLabel={bookingModal.submitLabel}
          defaultService={bookingModal.defaultService}
          defaultManufacturer={bookingModal.defaultManufacturer}
          defaultCountry={bookingModal.defaultCountry || 'Uganda'}
        />
      </div>
    </div>
  );
}

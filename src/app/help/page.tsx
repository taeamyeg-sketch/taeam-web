import type { Metadata } from 'next';
import { AppFallback } from '@/components/AppFallback';
import { SEALED } from '@/lib/launch';
import { HELPLINE_DISPLAY, SUPPORT_EMAIL } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Help & support',
  description: `Get help from Taeam, the halal food delivery app in Edmonton: your order, your account or the launch waitlist. Call ${HELPLINE_DISPLAY} or email ${SUPPORT_EMAIL}.`,
};

export default function HelpPage() {
  return (
    <AppFallback
      brand="taeam"
      title="Help & support"
      subtitle={
        SEALED
          ? `Taeam isn't open for orders yet. Got a question about the waitlist or a reservation? Email us at ${SUPPORT_EMAIL}.`
          : `Open Help in the Taeam app to get help with an order, chat with support, or manage your account. You can also email us at ${SUPPORT_EMAIL}.`
      }
      deepLink="taeam://help"
      contactEmail={SUPPORT_EMAIL}
      showContact
    />
  );
}

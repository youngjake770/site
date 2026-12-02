'use client';

import { Link } from '@/components/ui/link';
import { cn } from '@/lib/utils';
import { Icon } from '@ui/icon';

interface ContactInfoProps {
  icon: React.ReactNode;
  title: string;
  content: string | React.ReactNode;
}

const ContactInfo = ({ icon, title, content }: ContactInfoProps) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0">
      <div className="p-3 bg-sky-100 dark:bg-indigo/10 rounded-lg">{icon}</div>
    </div>
    <div>
      <h3 className="font-medium mb-1">{title}</h3>
      <div className="text-slate-600 dark:text-slate-300">{content}</div>
    </div>
  </div>
);

export function ContactSidebar() {
  return (
    <aside
      className={cn(
        'lg:col-span-4 h-fit',
        'space-y-6 lg:sticky lg:top-24 self-start',
        'bg-white dark:bg-slate-800',
        'p-6 lg:p-8 rounded-xl shadow-sm'
      )}
    >
      <div className="space-y-6">
        <h5>Open Heptagon, Inc.</h5>
        <ContactInfo
          icon={
            <Icon name="Mail" className="w-6 h-6 text-indigo dark:text-sky" />
          }
          title="Email"
          content={
            <Link
              href="mailto:jake@openheptagon.com"
              aria-label="Click here to open a new email to jake@openheptagon.com"
              noButtonWrapper
            >
              jake@openheptagon.com
            </Link>
          }
        />
        <ContactInfo
          icon={
            <Icon name="Phone" className="w-6 h-6 text-indigo dark:text-sky" />
          }
          title="Phone"
          content={
            <Link
              href="tel:+16502603527"
              aria-label="If you're on a mobile device, click here to call our number: (650) 260-3527"
              noButtonWrapper
            >
              (650) 260-3527
            </Link>
          }
        />
        <ContactInfo
          icon={
            <Icon name="MapPin" className="w-6 h-6 text-indigo dark:text-sky" />
          }
          title="Location"
          content="San Jose, California, USA"
        />
      </div>
    </aside>
  );
}

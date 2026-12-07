import SiteLayout from '@/app/(site)/layout';

/** The booking route wears the same shell as the rest of the site. */
export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}

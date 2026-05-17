import './globals.css';

export const metadata = {
  title: 'CorePulse Studio - The Pulse of Your Product',
  description:
    'CorePulse Studio landing page converted from static HTML into a Next.js App Router project.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

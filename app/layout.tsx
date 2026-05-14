import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SAR Email Generator | Request Job Interview Feedback',
  description: 'Generate a formal Subject Access Request (SAR) email to demand your interview notes, scores, and feedback after job rejection under GDPR/DPA 2018.',
  keywords: 'SAR, Subject Access Request, Job Rejection, Interview Feedback, GDPR, Data Protection Act',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className="dark bg-[#0a0a0a] text-white">
      <body className="antialiased selection:bg-neutral-800 selection:text-white" suppressHydrationWarning>{children}</body>
    </html>
  );
}

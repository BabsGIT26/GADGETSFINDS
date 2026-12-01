import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/app/homepage/components/Footer';

const EMAIL = 'info@gadgets-finds.com';
const MAILTO = `mailto:${EMAIL}`;

const methods = [
  {
    title: 'Email',
    description: 'The best way to reach us. We read every message.',
    contact: EMAIL,
    href: MAILTO,
  },
  {
    title: 'Twitter / X',
    description: 'Follow along for site and guide updates.',
    contact: '@Gadgets_finds',
    href: 'https://x.com/Gadgets_finds',
  },
  {
    title: 'Pinterest',
    description: 'Boards of the gadgets we write about.',
    contact: '@best_gadgets_finds',
    href: 'https://www.pinterest.com/best_gadgets_finds/',
  },
  {
    title: 'Phone',
    description: 'If email is not practical, you can call.',
    contact: '+1 229 850 8834',
    href: 'tel:+12298508834',
  },
];

export default function ContactUs() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Header />

      <div className="container mx-auto px-4 pb-12 max-w-3xl site-pad-top">
        <div className="mb-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-text-primary mb-4">
            Contact us
          </h1>
          <p className="text-brand-text-secondary text-lg md:text-xl leading-relaxed">
            Questions about a guide, a typo, a partnership, or something we got wrong? Email{' '}
            <a href={MAILTO} className="text-brand-primary font-semibold underline underline-offset-4">
              {EMAIL}
            </a>
            . That is the most reliable way to reach the Gadgets Finds editorial team, and we aim to reply within a few business days.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {methods.map((method) => {
            const external = method.href.startsWith('http');
            return (
              <a
                key={method.title}
                href={method.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-brand-primary transition-all"
              >
                <h2 className="text-lg font-bold text-brand-text-primary mb-2">{method.title}</h2>
                <p className="text-brand-text-secondary text-sm mb-2">{method.description}</p>
                <p className="text-brand-primary font-semibold text-sm">{method.contact}</p>
              </a>
            );
          })}
        </div>

        <div className="space-y-6 text-brand-text-secondary leading-relaxed mb-12">
          <h2 className="text-2xl font-bold text-brand-text-primary">What to expect</h2>
          <p>
            We are a small affiliate publishing site. We research manufacturer specifications and independent reviews; we do not hands-on test every product. If you spotted an error, please include the page URL and what should change.
          </p>
          <p>
            We do not accept payment for a higher ranking in a guide. For advertising or partnership ideas, email us with a short description of the proposal. For how we work, see{' '}
            <Link href="/how-we-research" className="text-brand-primary underline underline-offset-4">
              how we research
            </Link>
            {' '}and our{' '}
            <Link href="/affiliate-disclosure" className="text-brand-primary underline underline-offset-4">
              affiliate disclosure
            </Link>
            .
          </p>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-sm text-brand-text-secondary space-y-2">
          <h2 className="text-lg font-bold text-brand-text-primary mb-3">Business information</h2>
          <p>
            <span className="text-brand-text-primary font-semibold">Company:</span> Best Gadgets Finds LLC
          </p>
          <p>
            <span className="text-brand-text-primary font-semibold">Email:</span>{' '}
            <a href={MAILTO} className="text-brand-primary underline underline-offset-4">
              {EMAIL}
            </a>
          </p>
          <p>
            <span className="text-brand-text-primary font-semibold">Phone:</span> +1 229 850 8834
          </p>
          <p>
            <span className="text-brand-text-primary font-semibold">Address:</span> 2105 Vista Oeste NW Suite E #3494, Albuquerque, NM 87120
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}

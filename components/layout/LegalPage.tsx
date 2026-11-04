import Link from 'next/link';
import { BasicPage } from '@/components/layout/BasicPage';

function LinkedText({ text }: { text: string }) {
  return text.split(/(info@imerai\.com|https:\/\/mangoaiusa\.com|Privacy Policy)/g).map((part, index) => {
    const href = part === 'info@imerai.com' ? `mailto:${part}`
      : part === 'https://mangoaiusa.com' ? part
      : part === 'Privacy Policy' ? '/privacy-policy' : null;
    return href ? <Link key={index} href={href} className="break-words font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800">{part}</Link> : part;
  });
}

export function LegalPage({ title, blocks }: {
  title: string;
  blocks: { type: string; text: string }[];
}) {
  return (
    <BasicPage eyebrow="Legal" title={title} description="Last Updated: November 4, 2026">
      <article className="space-y-5 text-base leading-8 text-slate-700">
        {blocks.map((block, index) => block.type === 'heading' ? (
          <h2 key={index} className="!mt-10 text-xl font-semibold leading-snug text-slate-900">{block.text}</h2>
        ) : block.type === 'subheading' ? (
          <h3 key={index} className="!mt-6 text-lg font-semibold text-slate-900">{block.text}</h3>
        ) : <p key={index}><LinkedText text={block.text} /></p>)}
      </article>
      <nav aria-label="Legal pages" className="flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6 text-base font-medium text-brand-700">
        <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>
        <Link href="/terms-of-service" className="underline underline-offset-4">Terms of Service</Link>
        <Link href="/data-deletion" className="underline underline-offset-4">Data Deletion</Link>
      </nav>
    </BasicPage>
  );
}

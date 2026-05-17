import fs from 'node:fs';
import path from 'node:path';
import Script from 'next/script';

const bodyHtml = fs.readFileSync(
  path.join(process.cwd(), 'app', 'corepulse-body.html'),
  'utf8'
);

const faqScript = fs.readFileSync(
  path.join(process.cwd(), 'app', 'corepulse-script.js'),
  'utf8'
);

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <Script
        id="corepulse-inline-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: faqScript }}
      />
    </>
  );
}

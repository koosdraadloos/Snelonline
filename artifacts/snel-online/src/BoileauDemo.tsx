import { useEffect } from 'react';

export default function BoileauDemo() {
  useEffect(() => {
    document.title = 'Boileau | Demonstratie';

    const metadata: Record<string, string> = {
      description: 'Demonstratie van Boileau Brandbeveiliging.',
      robots: 'noindex, nofollow, noarchive',
      'og:title': 'Boileau | Demonstratie',
      'og:description': 'Demonstratie van Boileau Brandbeveiliging.',
      'twitter:title': 'Boileau | Demonstratie',
      'twitter:description': 'Demonstratie van Boileau Brandbeveiliging.',
    };

    for (const [name, content] of Object.entries(metadata)) {
      const attribute = name.startsWith('og:') ? 'property' : 'name';
      const element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${name}"]`,
      );
      if (element) element.content = content;
    }
  }, []);

  return (
    <main aria-label="Boileau demonstratie">
      <iframe
        title="Boileau Brandbeveiliging"
        src="https://boileau-kiwi.replit.app/"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"
        style={{
          position: 'fixed',
          inset: 0,
          display: 'block',
          width: '100%',
          height: '100dvh',
          border: 0,
          background: '#fff',
        }}
      />
    </main>
  );
}

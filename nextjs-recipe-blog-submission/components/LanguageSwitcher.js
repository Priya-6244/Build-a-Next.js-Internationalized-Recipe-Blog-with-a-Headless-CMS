
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function LanguageSwitcher() {
  const router = useRouter();
  const { asPath } = router;

  return (
    <div data-testid="language-switcher">
      {['en','es','fr'].map(l => (
        <Link key={l} href={asPath} locale={l}>{l.toUpperCase()}</Link>
      ))}
    </div>
  );
}

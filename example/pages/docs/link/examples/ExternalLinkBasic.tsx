import { ExternalLink, Link } from '@/components/ui/link';

export function ExternalLinkBasic() {
  return (
    <ExternalLink href="https://docs.expo.dev/router/introduction/">
      <Link.Text>Documentacion de Expo Router</Link.Text>
    </ExternalLink>
  );
}

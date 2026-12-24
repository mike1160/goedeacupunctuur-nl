import NextLink from 'next/link';

/** Link die niets vooruit ophaalt. Een lijst met honderd zaken gaf anders honderd verzoeken per bezoeker: onnodig verbruik, en genoeg om de rem op misbruik te raken. */
export default function Link(p: React.ComponentProps<typeof NextLink>) {
  return <NextLink {...p} prefetch={false} />;
}

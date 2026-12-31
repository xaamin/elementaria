import { Link } from '@/components/ui/link';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const related = [
  { href: '/docs/button', label: 'Button' },
  { href: '/docs/dropdown', label: 'Dropdown' },
  { href: '/docs/stepper', label: 'Stepper' },
];

export function LinkList() {
  return (
    <VStack className="items-start gap-2">
      <Text bold>Componentes relacionados</Text>
      {related.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
        >
          {label}
        </Link>
      ))}
    </VStack>
  );
}

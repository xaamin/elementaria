import { Link } from '@/components/ui/link';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

export interface TableOfContentsProps {
  entries: readonly { id: string; title: string; nested?: boolean }[];
}

/** "En esta pagina": anchors to the sections of the document (web). */
export function TableOfContents({ entries }: TableOfContentsProps) {
  return (
    <VStack
      role="navigation"
      aria-label="En esta pagina"
      className="gap-2"
    >
      <Text
        size="xs"
        bold
        className="uppercase text-typography-500"
      >
        En esta pagina
      </Text>
      {entries.map(({ id, title, nested }) => (
        <Link
          key={id}
          href={`#${id}`}
          className={nested ? 'pl-3' : undefined}
        >
          {title}
        </Link>
      ))}
    </VStack>
  );
}

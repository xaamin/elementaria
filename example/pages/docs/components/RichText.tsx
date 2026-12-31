import { Text } from '@/components/ui/text';

export interface RichTextProps {
  /** Text with inline code between backticks. */
  children: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function RichText({ children, size = 'md', className }: RichTextProps) {
  const parts = children.split('`');

  return (
    <Text
      size={size}
      className={className}
    >
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <Text
            key={index}
            size={size}
            className="rounded bg-background-100 px-1 font-mono text-typography-900"
          >
            {part}
          </Text>
        ) : (
          part
        ),
      )}
    </Text>
  );
}

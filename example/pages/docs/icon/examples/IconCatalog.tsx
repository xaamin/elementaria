import { HStack } from '@/components/ui/hstack';
import {
  AddIcon,
  BellIcon,
  CalendarDaysIcon,
  CopyIcon,
  DownloadIcon,
  EditIcon,
  Icon,
  MailIcon,
  SettingsIcon,
  TrashIcon,
} from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

const icons = [
  { name: 'AddIcon', glyph: AddIcon },
  { name: 'EditIcon', glyph: EditIcon },
  { name: 'TrashIcon', glyph: TrashIcon },
  { name: 'CopyIcon', glyph: CopyIcon },
  { name: 'DownloadIcon', glyph: DownloadIcon },
  { name: 'MailIcon', glyph: MailIcon },
  { name: 'BellIcon', glyph: BellIcon },
  { name: 'CalendarDaysIcon', glyph: CalendarDaysIcon },
  { name: 'SettingsIcon', glyph: SettingsIcon },
];

export function IconCatalog() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      {icons.map((icon) => (
        <VStack
          key={icon.name}
          className="w-32 items-center gap-2 rounded-lg border border-outline-200 p-3"
        >
          <Icon
            as={icon.glyph}
            size="lg"
          />
          <Text size="xs">{icon.name}</Text>
        </VStack>
      ))}
    </HStack>
  );
}

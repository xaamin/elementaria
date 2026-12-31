import { Center } from '@/components/ui/center';
import { HStack } from '@/components/ui/hstack';
import { BellIcon, Icon, MailIcon, SettingsIcon } from '@/components/ui/icon';

const icons = [BellIcon, MailIcon, SettingsIcon];

export function CenterIcon() {
  return (
    <HStack className="gap-3">
      {icons.map((icon, index) => (
        <Center
          key={index}
          className="h-12 w-12 rounded-full bg-background-100"
        >
          <Icon
            as={icon}
            className="text-typography-700"
          />
        </Center>
      ))}
    </HStack>
  );
}

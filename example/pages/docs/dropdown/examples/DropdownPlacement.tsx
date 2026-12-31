import { Dropdown } from '@/components/ui/dropdown';
import { HStack } from '@/components/ui/hstack';

const placements = ['bottom left', 'top', 'right top'] as const;

export function DropdownPlacement() {
  return (
    <HStack className="flex-wrap justify-center gap-2">
      {placements.map((placement) => (
        <Dropdown
          key={placement}
          placement={placement}
        >
          <Dropdown.Toggle>{placement}</Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item size="sm">Primera opcion</Dropdown.Item>
            <Dropdown.Item size="sm">Segunda opcion</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      ))}
    </HStack>
  );
}

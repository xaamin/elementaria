import { createIcon, Icon } from '@/components/ui/icon';

const DiamondIcon = createIcon({
  viewBox: '0 0 24 24',
  d: 'M12 2 22 12 12 22 2 12Z',
});

export function IconCustom() {
  return (
    <Icon
      as={DiamondIcon}
      size="xl"
      className="self-center text-primary-600"
    />
  );
}

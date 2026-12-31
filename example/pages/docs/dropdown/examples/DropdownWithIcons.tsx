import { Dropdown } from '@/components/ui/dropdown';
import { CopyIcon, EditIcon, Icon, TrashIcon } from '@/components/ui/icon';

export function DropdownWithIcons() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="secondary">Documento</Dropdown.Toggle>
      <Dropdown.Menu>
        <Dropdown.Item size="sm">
          <Icon
            as={EditIcon}
            size="sm"
          />
          Editar
        </Dropdown.Item>
        <Dropdown.Item size="sm">
          <Icon
            as={CopyIcon}
            size="sm"
          />
          Duplicar
        </Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item
          size="sm"
          disabled
        >
          <Icon
            as={TrashIcon}
            size="sm"
          />
          Eliminar
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

import { Dropdown } from '@/components/ui/dropdown';

const actions = [
  'Ver detalle',
  'Descargar ZIP',
  'Descargar PDF',
  'Descargar XML',
  'Enviar por correo',
  'Validar',
  'Clonar',
  'Sustituir',
  'Cancelar',
];

export function DropdownLong() {
  return (
    <Dropdown>
      <Dropdown.Toggle>Acciones</Dropdown.Toggle>
      <Dropdown.Menu>
        {actions.map((action) => (
          <Dropdown.Item key={action}>{action}</Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}

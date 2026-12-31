import { Fragment, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { type Column, DataTable } from '@/components/ui/datatable';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';

import type { ApiProp, ApiType } from '../api';
import { InlineCode } from './InlineCode';
import { RichText } from './RichText';

export interface PropsTableProps {
  name: string;
  native: ApiType | undefined;
  web: ApiType | undefined;
  descriptions?: Record<string, string>;
  defaults?: Record<string, string>;
}

type Row = ApiProp & { platform?: 'web' | 'native' };

// Props declared on both platforms, plus the ones exclusive to each.
function mergeRows(native: ApiType | undefined, web: ApiType | undefined) {
  const webNames = new Set(web?.props.map((prop) => prop.name));
  const nativeNames = new Set(native?.props.map((prop) => prop.name));
  const rows: Row[] = (native?.props ?? []).map((prop) => ({
    ...prop,
    platform: webNames.has(prop.name) || !web ? undefined : 'native',
  }));

  for (const prop of web?.props ?? []) {
    if (!nativeNames.has(prop.name)) {
      rows.push({ ...prop, platform: native ? 'web' : undefined });
    }
  }

  return rows;
}

const columns: Column<Row>[] = [
  {
    name: 'Prop',
    dataKey: 'name',
    onCell: () => ({ className: 'min-w-[160px] align-top' }),
    cell: (name: string, prop) => (
      <VStack className="items-start gap-1">
        <InlineCode>{name}</InlineCode>
        {prop.required && (
          <Badge
            size="sm"
            variant="danger"
          >
            requerida
          </Badge>
        )}
        {!!prop.platform && (
          <Badge
            size="sm"
            variant="info"
          >
            {prop.platform === 'web' ? 'solo web' : 'solo nativo'}
          </Badge>
        )}
      </VStack>
    ),
  },
  {
    name: 'Tipo',
    dataKey: 'type',
    onCell: () => ({ className: 'min-w-[180px] align-top' }),
    cell: (type: string) => (
      <Text
        size="sm"
        className="font-mono text-primary-600"
      >
        {type}
      </Text>
    ),
  },
  {
    name: 'Por defecto',
    dataKey: 'default',
    onCell: () => ({ className: 'min-w-[120px] align-top' }),
    cell: (value: string | null) => (
      <Text
        size="sm"
        className="font-mono"
      >
        {value ?? '-'}
      </Text>
    ),
  },
  {
    name: 'Descripcion',
    dataKey: 'description',
    onCell: () => ({ className: 'min-w-[280px] align-top' }),
    cell: (description: string) => (
      <RichText size="sm">{description || '-'}</RichText>
    ),
  },
];

export function PropsTable({
  name,
  native,
  web,
  descriptions = {},
  defaults = {},
}: PropsTableProps) {
  const [showInherited, setShowInherited] = useState(false);

  const rows = mergeRows(native, web).map((prop) => ({
    ...prop,
    default: defaults[prop.name] ?? prop.default,
    description: descriptions[prop.name] ?? prop.description,
  }));

  const inherits = Object.entries(native?.inherits ?? web?.inherits ?? {});

  const inheritedCount = inherits.reduce(
    (total, [, groups]) =>
      total +
      Object.values(groups).reduce((sum, names) => sum + names.length, 0),
    0,
  );

  return (
    <VStack className="gap-3">
      {rows.length > 0 && (
        <VStack
          role="group"
          aria-label={`Props de ${name}`}
          className="overflow-hidden rounded-lg border border-outline-200"
        >
          <DataTable
            columns={columns}
            data={rows}
            rowKey="name"
          />
        </VStack>
      )}

      {inheritedCount > 0 && (
        <VStack className="gap-2">
          <HStack className="flex-wrap items-center gap-2">
            <Text size="sm">
              Hereda {inheritedCount} props de{' '}
              {inherits.map(([origin]) => origin).join(', ')}.
            </Text>
            <Button
              size="xs"
              variant="link"
              className="h-auto"
              onPress={() => setShowInherited((value) => !value)}
            >
              {showInherited ? 'Ocultar heredadas' : 'Ver heredadas'}
            </Button>
          </HStack>
          {showInherited && (
            <VStack className="gap-2 rounded-lg bg-background-50 p-3">
              {inherits.map(([origin, groups]) => (
                <Fragment key={origin}>
                  {Object.entries(groups).map(([owner, names]) => (
                    <Text
                      key={`${origin}-${owner}`}
                      size="xs"
                    >
                      <Text
                        size="xs"
                        bold
                      >
                        {owner} ({origin}):{' '}
                      </Text>
                      <Text
                        size="xs"
                        className="font-mono"
                      >
                        {names.join(', ')}
                      </Text>
                    </Text>
                  ))}
                </Fragment>
              ))}
            </VStack>
          )}
        </VStack>
      )}
    </VStack>
  );
}

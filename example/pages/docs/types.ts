import type { LucideIcon } from 'lucide-react-native';
import type { ComponentType, ReactElement } from 'react';

export type ControlValue = string | boolean;

export type ControlValues = Record<string, ControlValue>;

export type PlaygroundControl =
  | {
      type: 'select';
      name: string;
      options: readonly string[];
      default: string;
    }
  | { type: 'boolean'; name: string; default: boolean }
  | { type: 'text'; name: string; default: string };

export interface Playground {
  controls: readonly PlaygroundControl[];
  render: (values: ControlValues) => ReactElement;
  code: (values: ControlValues) => string;
}

/** A compound member (`Button`, `Button.Text`...) and its exported props type. */
export interface DocMember {
  name: string;
  propsType: string;
  description: string;
  /** Descriptions for the props declared by the component, by prop name. */
  props?: Record<string, string>;
  /** Effective defaults not written as destructuring initializers. */
  defaults?: Record<string, string>;
}

export interface PlatformOutput {
  platform: string;
  output: string;
}

export interface DocNote {
  title: string;
  items: readonly string[];
}

export interface DocExample {
  /** File name in `pages/docs/<slug>/examples`, without extension. */
  id: string;
  title: string;
  description: string;
  Component: ComponentType;
}

export interface ComponentDoc {
  slug: string;
  /** Folder under `components/ui`. */
  folder: string;
  name: string;
  description: string;
  importStatement: string;
  anatomy: string;
  playground?: Playground;
  members: readonly DocMember[];
  platforms: readonly PlatformOutput[];
  notes: readonly DocNote[];
  examples: readonly DocExample[];
  /** Thematic guide in `components/ui/docs`. */
  guide: string;
  /** Depends on the DOM: previews are rendered only on web. */
  webOnly?: boolean;
}

export interface CatalogGroup {
  title: string;
  /** Icon of the group entries in the sidebar. */
  icon: LucideIcon;
  items: readonly { name: string; slug: string }[];
}

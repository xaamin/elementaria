import { Children, isValidElement, type ReactNode } from 'react';

const isText = (node: unknown): node is string | number =>
  typeof node === 'string' || typeof node === 'number';

/**
 * Whether the children are only text: a string, a number or several of them,
 * as JSX delivers `Hello {name}`. They must render inside one text component,
 * since raw text inside a view fails on native.
 */
const isTextChildren = (children: ReactNode): boolean => {
  const nodes = Children.toArray(children);

  return nodes.length > 0 && nodes.every(isText);
};

const collectText = (node: unknown): string => {
  if (isText(node)) {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(collectText).join('');
  }

  if (!isValidElement<Record<string, unknown>>(node)) {
    return '';
  }

  const { props } = node;

  // A component that renders its own text only shows it through its props
  const candidates = [
    props.children,
    props['aria-label'],
    props.accessibilityLabel,
    props.label,
  ];

  const text = candidates.map(collectText).find((value) => value.trim() !== '');

  return ` ${text ?? ''} `;
};

/** The plain text of a node, at any depth, with its elements separated by spaces */
const textContent = (node: ReactNode): string =>
  collectText(node).replace(/\s+/g, ' ').trim();

export { isText, isTextChildren, textContent };

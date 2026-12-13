import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  Platform,
  Pressable,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { SafeAreaView } from '@/components/z/safe-area-view';

import { ToastCard, type ToastCardTarget } from './ToastCard';
import { ToastDetailModal } from './ToastDetailModal';
import {
  ToasterAvoidContext,
  ToasterContext,
  type ToasterAvoidArea,
} from './ToasterContext';
import type {
  ToasterController,
  ToasterProviderProps,
  ToastOptions,
} from './types';

type Entry = { id: string; options: ToastOptions; leaving: boolean };

/** How much of each card peeks behind the first one, collapsed */
const PEEK = 10;

/** Space between the cards, expanded */
const GAP = 8;

/** Each card behind is this much smaller, collapsed */
const SHRINK = 0.05;

const DEFAULT_DURATION = 4000;

// The native view keeps the stack under the notch without a provider; the web
// one needs `SafeAreaProvider`, and a window has no notch
const Frame = Platform.OS === 'web' ? View : SafeAreaView;

const MARGIN = 16;

const WIDTH = 360;

/** From this width (`md`) the stack goes at the bottom right with `auto` */
const WIDE = 768;

function resolvedDuration(options: ToastOptions): number | null {
  if (options.duration !== undefined) {
    return options.duration;
  }

  if (options.variant === 'danger' || options.detail !== undefined) {
    return null;
  }

  return DEFAULT_DURATION;
}

/**
 * Mounts the notifications of the app (`useToaster`) as a stack of cards, one
 * behind the other, over everything. Hovering the stack (on web) or tapping it
 * (on phones) spreads the cards up to `expandedToasts` and stops their time; a
 * card leaves when the user presses it or closes it, or when its time runs out.
 * Errors stay until the user closes them, and «View details» opens what does not
 * fit in a modal. `UIThemeProvider` already mounts it, outside of the overlay
 * provider: drawers and modals render apart from the app's tree on native, and
 * they must still reach `useToaster`.
 */
const ToasterProvider = ({
  children,
  placement = 'auto',
  visibleToasts = 3,
  expandedToasts = 5,
}: ToasterProviderProps) => {
  const [entries, setEntries] = useState<Entry[]>([]);

  const [heights, setHeights] = useState<Record<string, number>>({});

  const [hovered, setHovered] = useState(false);

  const [tapped, setTapped] = useState(false);

  const [detail, setDetail] = useState<{
    title: string;
    content: ReactNode;
  } | null>(null);

  const { width } = useWindowDimensions();

  const counter = useRef(0);

  // The callbacks read the entries of the last render
  const latest = useRef(entries);

  latest.current = entries;

  // Where each card was last, so a leaving card leaves from there
  const lastTargets = useRef(new Map<string, ToastCardTarget>());

  // The floating elements the stack keeps clear of (`useToasterAvoid`)
  const [areas, setAreas] = useState<Record<string, ToasterAvoidArea>>({});

  const avoid = useCallback((key: string, area: ToasterAvoidArea | null) => {
    setAreas((previous) => {
      if (area === null) {
        if (!(key in previous)) {
          return previous;
        }

        const next = { ...previous };

        delete next[key];

        return next;
      }

      const current = previous[key];

      if (current?.side === area.side && current.top === area.top) {
        return previous;
      }

      return { ...previous, [key]: area };
    });
  }, []);

  const show = useCallback((options: ToastOptions) => {
    counter.current += 1;

    const id = options.id ?? `toast-${counter.current}`;

    setEntries((previous) => {
      const index = previous.findIndex(
        (entry) => entry.id === id && !entry.leaving,
      );

      if (index >= 0) {
        return previous.map((entry, position) =>
          position === index ? { ...entry, options } : entry,
        );
      }

      return [
        { id, options, leaving: false },
        ...previous.filter((entry) => entry.id !== id),
      ];
    });

    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setEntries((previous) =>
      previous.map((entry) =>
        entry.id === id && !entry.leaving ? { ...entry, leaving: true } : entry,
      ),
    );
  }, []);

  const dismissAll = useCallback(() => {
    setEntries((previous) =>
      previous.map((entry) => ({ ...entry, leaving: true })),
    );
  }, []);

  const removed = useCallback((id: string) => {
    const entry = latest.current.find((item) => item.id === id);

    setEntries((previous) =>
      previous.filter((item) => item.id !== id || !item.leaving),
    );

    setHeights((previous) => {
      const next = { ...previous };

      delete next[id];

      return next;
    });

    lastTargets.current.delete(id);

    entry?.options.onDismiss?.();
  }, []);

  const measure = useCallback((id: string, height: number) => {
    setHeights((previous) =>
      previous[id] === height ? previous : { ...previous, [id]: height },
    );
  }, []);

  const controller = useMemo<ToasterController>(
    () => ({
      show,
      success: (options) => show({ ...options, variant: 'success' }),
      danger: (options) => show({ ...options, variant: 'danger' }),
      warning: (options) => show({ ...options, variant: 'warning' }),
      info: (options) => show({ ...options, variant: 'info' }),
      dismiss,
      dismissAll,
    }),
    [show, dismiss, dismissAll],
  );

  const active = entries.filter((entry) => !entry.leaving);

  const expanded = (hovered || tapped) && active.length > 1;

  const paused = hovered || tapped || detail !== null;

  useEffect(() => {
    if (active.length <= 1) {
      setTapped(false);
    }
  }, [active.length]);

  let resolved = placement;

  if (placement === 'auto') {
    resolved = width >= WIDE ? 'bottom-right' : 'top';
  }

  const anchor = resolved === 'top' ? 'top' : 'bottom';

  // Toward the inside of the screen: up from the bottom, down from the top
  const inward = anchor === 'bottom' ? -1 : 1;

  const targets = new Map<string, ToastCardTarget>();

  let offset = 0;

  active.forEach((entry, index) => {
    let target: ToastCardTarget;

    if (expanded) {
      target = {
        y: inward * offset,
        scale: 1,
        opacity: index < expandedToasts ? 1 : 0,
        zIndex: active.length - index,
      };
    } else {
      target = {
        y: inward * index * PEEK,
        scale: 1 - index * SHRINK,
        opacity: index < visibleToasts ? 1 : 0,
        zIndex: active.length - index,
      };
    }

    offset += (heights[entry.id] ?? 0) + GAP;

    targets.set(entry.id, target);
    lastTargets.current.set(entry.id, target);
  });

  const front = active[0] ? (heights[active[0].id] ?? 0) : 0;

  let height = front + Math.min(active.length - 1, visibleToasts - 1) * PEEK;

  if (expanded) {
    height = active
      .slice(0, expandedToasts)
      .reduce((sum, entry) => sum + (heights[entry.id] ?? 0) + GAP, -GAP);
  }

  const pressCard = (id: string) => {
    // On a phone the first tap spreads the stack; the next one closes the card
    if (Platform.OS !== 'web' && !expanded && active.length > 1) {
      setTapped(true);

      return;
    }

    dismiss(id);
  };

  const openDetail = (id: string) => {
    const entry = latest.current.find((item) => item.id === id);

    if (entry?.options.detail !== undefined) {
      setDetail({
        title: entry.options.detailTitle ?? entry.options.title,
        content: entry.options.detail,
      });
    }
  };

  const viewportWidth = Math.min(WIDTH, width - 2 * MARGIN);

  // On web it stays fixed to the window, over whatever scrolls
  const position = (
    Platform.OS === 'web' ? 'fixed' : 'absolute'
  ) as ViewStyle['position'];

  // At the bottom right it goes up above a floating element on that side
  const raised = Object.values(areas)
    .filter((area) => area.side === 'right')
    .reduce((highest, area) => Math.max(highest, area.top + GAP), MARGIN);

  let frame: ViewStyle = {
    position,
    right: MARGIN,
    bottom: raised,
    width: viewportWidth,
  };

  if (anchor === 'top') {
    frame = { position, top: 0, left: 0, right: 0 };
  }

  return (
    <ToasterContext.Provider value={controller}>
      <ToasterAvoidContext.Provider value={avoid}>
        {children}
      </ToasterAvoidContext.Provider>

      {entries.length > 0 && (
        <Frame
          pointerEvents="box-none"
          style={{ ...frame, zIndex: 9999 }}
        >
          <Pressable
            accessible={false}
            focusable={false}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            style={{
              height,
              margin: anchor === 'top' ? MARGIN : 0,
              alignSelf: anchor === 'top' ? 'center' : 'auto',
              width: anchor === 'top' ? viewportWidth : '100%',
            }}
          >
            <View
              pointerEvents="box-none"
              style={{ flex: 1 }}
            >
              {entries.map((entry) => (
                <ToastCard
                  key={entry.id}
                  id={entry.id}
                  options={entry.options}
                  duration={resolvedDuration(entry.options)}
                  anchor={anchor}
                  target={
                    targets.get(entry.id) ??
                    lastTargets.current.get(entry.id) ?? {
                      y: 0,
                      scale: 1,
                      opacity: 0,
                      zIndex: 0,
                    }
                  }
                  paused={paused}
                  leaving={entry.leaving}
                  interactive={(targets.get(entry.id)?.opacity ?? 0) > 0}
                  onMeasure={measure}
                  onPress={pressCard}
                  onDismiss={dismiss}
                  onRemoved={removed}
                  onOpenDetail={openDetail}
                />
              ))}
            </View>
          </Pressable>
        </Frame>
      )}

      {/* Outside of the app's overlays, so it needs its own for the modal */}
      <OverlayProvider>
        <ToastDetailModal
          detail={detail}
          onClose={() => setDetail(null)}
        />
      </OverlayProvider>
    </ToasterContext.Provider>
  );
};

export { ToasterProvider };

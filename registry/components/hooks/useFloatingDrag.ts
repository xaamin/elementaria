import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  PanResponder,
  type LayoutChangeEvent,
  type PanResponderInstance,
} from 'react-native';

/** Where a floating element rests: the edge it sticks to and its distance to the bottom */
export type FloatingPosition = { side: 'left' | 'right'; bottom: number };

/**
 * A resting place that can also be any point of the bottom edge (`bottomEdge`): with `x`, its
 * distance to the left edge, it sits on the floor there; `side` is the half it is in
 */
export type FloatingEdgePosition = FloatingPosition & { x?: number };

/** Distance from the floating element to the edges of its container */
export const FLOATING_MARGIN = 16;

/** Dropped on the floor this close to a corner, it goes to the corner */
const CORNER_SNAP = 24;

/** Movement that turns a press into a drag */
const DRAG_THRESHOLD = 4;

const DEFAULT_POSITION: FloatingPosition = {
  side: 'right',
  bottom: FLOATING_MARGIN,
};

/** Keeps the distance to the bottom inside the container */
function clampBottom(bottom: number, height: number, size: number) {
  if (height <= 0) {
    return Math.max(bottom, FLOATING_MARGIN);
  }

  return Math.min(
    Math.max(bottom, FLOATING_MARGIN),
    height - size - FLOATING_MARGIN,
  );
}

/** Keeps the distance to the left edge inside the container */
function clampX(x: number, width: number, size: number) {
  if (width <= 0) {
    return Math.max(x, FLOATING_MARGIN);
  }

  return Math.min(Math.max(x, FLOATING_MARGIN), width - size - FLOATING_MARGIN);
}

/** Where it rests, as its distance to the left edge; at its side while the floor is `blocked` */
function restLeft(
  position: FloatingEdgePosition,
  width: number,
  size: number,
  blocked: boolean,
) {
  if (position.x !== undefined && !blocked) {
    return clampX(position.x, width, size);
  }

  if (position.side === 'left') {
    return FLOATING_MARGIN;
  }

  return Math.max(width - size - FLOATING_MARGIN, FLOATING_MARGIN);
}

/** On the floor, its distance to the left; at a side, to that edge (it stays there on resize) */
function sideStyle(
  position: FloatingEdgePosition,
  width: number,
  size: number,
  blocked: boolean,
): { left: number } | { right: number } {
  if (position.x !== undefined && !blocked) {
    return { left: clampX(position.x, width, size) };
  }

  if (position.side === 'left') {
    return { left: FLOATING_MARGIN };
  }

  return { right: FLOATING_MARGIN };
}

export interface FloatingDragOptions {
  /** Width and height of the floating element */
  size: number;
  /** The user can drag it; it sticks to the nearest side edge when released */
  draggable: boolean;
  /** Controlled position; use it with `onPositionChange` to keep it across screens */
  position?: FloatingEdgePosition;
  /** Starting position when it is not controlled; bottom right by default */
  defaultPosition?: FloatingEdgePosition;
  onPositionChange?: (position: FloatingEdgePosition) => void;
  /**
   * Dropped close to the bottom edge, it stays on the floor where it was dropped (`x`) instead of
   * going to a side edge; elsewhere it still sticks to the nearest side
   */
  bottomEdge?: boolean;
  /**
   * Something takes the middle of the bottom edge (a bulk action bar): while `true`, one resting
   * on the floor waits at its side and goes back when it is `false`
   */
  bottomEdgeBlocked?: boolean;
}

export interface FloatingDrag {
  /** The position it rests at */
  current: FloatingEdgePosition;
  /** Its distance to the bottom, kept inside the container */
  bottom: number;
  /** `left` or `right`, with the margin, for the style of the floating element */
  sideStyle: { left: number } | { right: number };
  /** Its distance to the left edge where it rests */
  left: number;
  /** Size of the container, measured with `onLayout` */
  area: { width: number; height: number };
  /** For the `onLayout` of the layer that fills the container */
  onLayout: (event: LayoutChangeEvent) => void;
  /** The offset while it is dragged; add `pan.getTranslateTransform()` to its transform */
  pan: Animated.ValueXY;
  panHandlers: PanResponderInstance['panHandlers'];
  /** For `onPressIn`: a new press starts */
  pressStart: () => void;
  /** For `onPress`: `true` when the press ended a drag and must not run its action */
  pressEndsDrag: () => boolean;
}

/**
 * The drag of a floating element over the content (the `Fab`, a mascot): it
 * follows the finger or the pointer and, when released, sticks to the nearest
 * side edge keeping its distance to the bottom (with `bottomEdge`, dropped near
 * the bottom it stays there, at any point of it). A drag ends with a click on web:
 * `pressEndsDrag` tells it so that click does not run the action
 */
export function useFloatingDrag({
  size,
  draggable,
  position,
  defaultPosition = DEFAULT_POSITION,
  onPositionChange,
  bottomEdge = false,
  bottomEdgeBlocked = false,
}: FloatingDragOptions): FloatingDrag {
  const [ownPosition, setOwnPosition] = useState(defaultPosition);

  const [area, setArea] = useState({ width: 0, height: 0 });

  const current = position ?? ownPosition;

  const pan = useRef(new Animated.ValueXY()).current;

  const dragged = useRef(false);

  const remember = (next: FloatingEdgePosition) => {
    setOwnPosition(next);
    onPositionChange?.(next);
  };

  // The handlers of PanResponder are created once: they read the latest values from here
  const latest = useRef({
    current,
    area,
    draggable,
    size,
    remember,
    bottomEdge,
    bottomEdgeBlocked,
  });

  latest.current = {
    current,
    area,
    draggable,
    size,
    remember,
    bottomEdge,
    bottomEdgeBlocked,
  };

  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, gesture) =>
        latest.current.draggable &&
        (Math.abs(gesture.dx) > DRAG_THRESHOLD ||
          Math.abs(gesture.dy) > DRAG_THRESHOLD),
      onPanResponderGrant: () => {
        dragged.current = true;
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
        useNativeDriver: false,
      }),
      onPanResponderRelease: (_, gesture) => {
        const {
          current: from,
          area: box,
          size: width,
          bottomEdge: floor,
          bottomEdgeBlocked: blocked,
        } = latest.current;

        const fromLeft = restLeft(from, box.width, width, blocked);

        const fromBottom = clampBottom(from.bottom, box.height, width);

        const droppedLeft = fromLeft + gesture.dx;

        const droppedBottom = fromBottom - gesture.dy;

        const side = droppedLeft + width / 2 < box.width / 2 ? 'left' : 'right';

        let next: FloatingEdgePosition = {
          side,
          bottom: clampBottom(droppedBottom, box.height, width),
        };

        // Close to the bottom edge it stays where it was dropped, unless that is almost the corner
        if (floor && droppedBottom <= FLOATING_MARGIN + width / 2) {
          const x = clampX(droppedLeft, box.width, width);

          const corner = restLeft({ side, bottom: 0 }, box.width, width, true);

          next = { side, bottom: FLOATING_MARGIN };

          if (Math.abs(x - corner) > CORNER_SNAP) {
            next.x = x;
          }
        }

        const toLeft = restLeft(next, box.width, width, blocked);

        // It continues from where it was dropped to its new resting place
        pan.setValue({
          x: droppedLeft - toLeft,
          y: gesture.dy - (fromBottom - next.bottom),
        });

        latest.current.remember(next);

        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          friction: 6,
          useNativeDriver: false,
        }).start();
      },
      onPanResponderTerminate: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    }),
  ).current;

  const resting = restLeft(current, area.width, size, bottomEdgeBlocked);

  // When the floor gets blocked or free again, it walks from where it was to its new place (a
  // drop already animates itself)
  const previous = useRef({ resting, blocked: bottomEdgeBlocked });

  useEffect(() => {
    const { resting: from, blocked } = previous.current;

    previous.current = { resting, blocked: bottomEdgeBlocked };

    if (blocked === bottomEdgeBlocked || from === resting || area.width <= 0) {
      return;
    }

    pan.setValue({ x: from - resting, y: 0 });

    Animated.spring(pan, {
      toValue: { x: 0, y: 0 },
      friction: 7,
      useNativeDriver: false,
    }).start();
  });

  const onLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;

    setArea({ width, height });
  };

  const pressStart = () => {
    dragged.current = false;
  };

  const pressEndsDrag = () => {
    if (!dragged.current) {
      return false;
    }

    dragged.current = false;

    return true;
  };

  return {
    current,
    bottom: clampBottom(current.bottom, area.height, size),
    sideStyle: sideStyle(current, area.width, size, bottomEdgeBlocked),
    left: resting,
    area,
    onLayout,
    pan,
    panHandlers: responder.panHandlers,
    pressStart,
    pressEndsDrag,
  };
}

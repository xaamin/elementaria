import { createContext, useContext, type ReactNode } from 'react';

/**
 * What the navigation components need from the router of the project: the
 * current route and a way to open another one. Each project writes its own
 * adapter (Expo Router, React Navigation, a state machine...).
 */
export interface NavigationAdapter {
  /** Current route, such as `/invoices/12` */
  pathname: string;
  navigate: (href: string) => void;
  /**
   * When an item is active; by default, when the route is its `href` or one
   * of its subroutes (`/docs/button` does not activate `/docs/button-group`)
   */
  isActive?: (pathname: string, href: string) => boolean;
}

export interface NavigationProviderProps {
  value: NavigationAdapter;
  children?: ReactNode;
}

const NavigationContext = createContext<NavigationAdapter | null>(null);

/**
 * Gives the router adapter to `Sidebar`, `TabBar` and `NavDrawer` below it.
 * Without it they still render: nothing is active and pressing does nothing,
 * unless they receive `activeHref` and `onNavigate`.
 */
const NavigationProvider = ({ value, children }: NavigationProviderProps) => {
  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

/** The adapter of the closest `NavigationProvider`, or `null` */
function useNavigationContext(): NavigationAdapter | null {
  return useContext(NavigationContext);
}

export { NavigationProvider, useNavigationContext };

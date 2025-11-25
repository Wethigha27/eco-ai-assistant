// Déclaration des types globaux pour React
declare namespace React {
  type ReactNode = any;
  type ComponentType<P = {}> = any;
  type FC<P = {}> = any;
  
  function useState<T>(initialState: T | (() => T)): [T, (newState: T | ((prevState: T) => T)) => void];
  function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T;
  function useRef<T>(initialValue: T): { current: T };
  function createContext<T>(defaultValue: T): React.Context<T>;
  function useContext<T>(context: React.Context<T>): T;
  function useMemo<T>(factory: () => T, deps: any[]): T;
  
  interface Context<T> {
    Provider: React.ComponentType<{ value: T; children?: ReactNode }>;
    Consumer: React.ComponentType<{ children: (value: T) => ReactNode }>;
  }
}

declare module 'react' {
  export = React;
  export as namespace React;
}

declare module 'react-dom' {
  export * from 'react-dom/client';
  export * from 'react-dom/server';
  export as namespace ReactDOM;
}

// Déclaration pour les fichiers SVG
declare module '*.svg' {
  import * as React from 'react';
  export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

// Déclaration pour les fichiers CSS modules
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

export {};

declare global {
  interface Window {
    localbus?: {
      init: () => void;
    };
    Scada?: any;
    Globals?: any;
    grp?: {
      write: (addr: string, val: any, type?: string) => void;
      read: (addr: string) => void;
      find: (addr: string) => any;
    };
    objectStore?: {
      initialized: boolean;
      addListener: (addr: string, cb: (obj: any) => void) => void;
      getValue: (addr: string) => any;
    };
  }
}

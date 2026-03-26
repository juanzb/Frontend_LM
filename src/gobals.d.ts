// src/globals.d.ts
export {};

declare global {
  interface LMObject {
    address: string;
    value: any;
  }

  var grp: {
    write: (address: string, value: any, datatype: string) => void;
  };

  var objectStore: {
    addListener: (address: string, callback: (obj: LMObject) => void) => void;
    getValue: (address: string) => any;
  };
}

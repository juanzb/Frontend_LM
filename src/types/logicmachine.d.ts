// src/types/logicmachine.d.ts
interface LMObject {
  address: string;
  value: any;
  name?: string;
}

interface Window {
  grp?: {
    write: (address: string, value: any, datatype?: string) => void;
    read: (address: string) => void;
  };
  objectStore?: {
    addListener: (address: string, callback: (obj: LMObject) => void) => void;
    getValue: (address: string) => any;
    getValues: () => LMObject[];
  };
}

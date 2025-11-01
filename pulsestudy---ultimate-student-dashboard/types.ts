
export interface Task {
  id: string;
  title: string;
  done: boolean;
  created: number;
}

export interface NoteFile {
  name: string;
  type: string;
  dataUrl: string;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  file?: NoteFile;
  created: number;
}

export interface Rank {
  name: string;
  min: number;
  max: number;
  badge: string;
  icon: string;
}

export type ModalContentType = 'note' | 'calculator' | 'stats' | null;

export interface ModalContent {
  type: ModalContentType;
  data?: any;
}

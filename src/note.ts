export interface NoteData {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
}

export class Note implements NoteData {
  id: number;
  title: string;
  content: string;
  createdAt: Date;

  constructor(id: number, title: string, content: string, createdAt?: Date) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.createdAt = createdAt || new Date();
  }
}

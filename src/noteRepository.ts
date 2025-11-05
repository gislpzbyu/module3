import { promises as fs } from "fs";
import { Note } from "./note.js";

const FILE_PATH = "src/notes.json";

export class NoteRepository {
  async loadNotes(): Promise<Note[]> {
    try {
      const data = await fs.readFile(FILE_PATH, "utf-8");
      const parsed = JSON.parse(data);
      return parsed.map((n: any) => new Note(n.id, n.title, n.content, new Date(n.createdAt)));
    } catch {
      console.log(" No existing notes found. Starting fresh.");
      return [];
    }
  }

  async saveNotes(notes: Note[]): Promise<void> {
    await fs.writeFile(FILE_PATH, JSON.stringify(notes, null, 2));
  }
}

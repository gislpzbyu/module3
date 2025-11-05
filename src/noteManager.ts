import { Note } from "./note.js";
import { NoteRepository } from "./noteRepository.js";

export class NoteManager {
  private notes: Note[] = [];
  private repo = new NoteRepository();

  async initialize() {
    this.notes = await this.repo.loadNotes();
  }

  async add(title: string, content: string) {
    const newNote = new Note(this.notes.length + 1, title, content);
    this.notes.push(newNote);
    await this.repo.saveNotes(this.notes);
    console.log(` Added note: "${title}"`);
  }

  list() {
    console.log("\n Your Notes:");
    this.notes.forEach((n) =>
      console.log(`${n.id}. ${n.title} — ${n.content} (Created: ${n.createdAt.toLocaleString()})`)
    );
  }

  async update(id: number, newContent: string) {
    const note = this.notes.find((n) => n.id === id);
    if (!note) return console.log(" Note not found.");
    note.content = newContent;
    await this.repo.saveNotes(this.notes);
    console.log(`  Note ${id} updated.`);
  }

  async delete(id: number) {
    this.notes = this.notes.filter((n) => n.id !== id);
    await this.repo.saveNotes(this.notes);
    console.log(`  Note ${id} deleted.`);
  }

  search(keyword: string) {
    const result = this.recursiveSearch(this.notes, keyword);
    console.log(" Search Results:\n", result);
  }

  private recursiveSearch(notes: Note[], keyword: string, index = 0, results: Note[] = []): Note[] {
    if (index >= notes.length) return results;
    const note = notes[index];
    if (note.title.includes(keyword) || note.content.includes(keyword)) results.push(note);
    return this.recursiveSearch(notes, keyword, index + 1, results);
  }
}

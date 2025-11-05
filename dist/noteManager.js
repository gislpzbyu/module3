"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoteManager = void 0;
const note_js_1 = require("./note.js");
const noteRepository_js_1 = require("./noteRepository.js");
class NoteManager {
    constructor() {
        this.notes = [];
        this.repo = new noteRepository_js_1.NoteRepository();
    }
    initialize() {
        return __awaiter(this, void 0, void 0, function* () {
            this.notes = yield this.repo.loadNotes();
        });
    }
    add(title, content) {
        return __awaiter(this, void 0, void 0, function* () {
            const newNote = new note_js_1.Note(this.notes.length + 1, title, content);
            this.notes.push(newNote);
            yield this.repo.saveNotes(this.notes);
            console.log(`✅ Added note: "${title}"`);
        });
    }
    list() {
        console.log("\n📒 Your Notes:");
        this.notes.forEach((n) => console.log(`${n.id}. ${n.title} — ${n.content} (Created: ${n.createdAt.toLocaleString()})`));
    }
    update(id, newContent) {
        return __awaiter(this, void 0, void 0, function* () {
            const note = this.notes.find((n) => n.id === id);
            if (!note)
                return console.log("⚠️ Note not found.");
            note.content = newContent;
            yield this.repo.saveNotes(this.notes);
            console.log(`✏️  Note ${id} updated.`);
        });
    }
    delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            this.notes = this.notes.filter((n) => n.id !== id);
            yield this.repo.saveNotes(this.notes);
            console.log(`  Note ${id} deleted.`);
        });
    }
    search(keyword) {
        const result = this.recursiveSearch(this.notes, keyword);
        console.log(" Search Results:\n", result);
    }
    recursiveSearch(notes, keyword, index = 0, results = []) {
        if (index >= notes.length)
            return results;
        const note = notes[index];
        if (note.title.includes(keyword) || note.content.includes(keyword))
            results.push(note);
        return this.recursiveSearch(notes, keyword, index + 1, results);
    }
}
exports.NoteManager = NoteManager;

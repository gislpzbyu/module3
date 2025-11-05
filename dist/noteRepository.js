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
exports.NoteRepository = void 0;
const fs_1 = require("fs");
const note_js_1 = require("./note.js");
const FILE_PATH = "src/notes.json";
class NoteRepository {
    loadNotes() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const data = yield fs_1.promises.readFile(FILE_PATH, "utf-8");
                const parsed = JSON.parse(data);
                return parsed.map((n) => new note_js_1.Note(n.id, n.title, n.content, new Date(n.createdAt)));
            }
            catch (_a) {
                console.log(" No existing notes found. Starting fresh.");
                return [];
            }
        });
    }
    saveNotes(notes) {
        return __awaiter(this, void 0, void 0, function* () {
            yield fs_1.promises.writeFile(FILE_PATH, JSON.stringify(notes, null, 2));
        });
    }
}
exports.NoteRepository = NoteRepository;

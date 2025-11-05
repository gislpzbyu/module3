import { NoteManager } from "./noteManager.js";

const manager = new NoteManager();

(async () => {
  await manager.initialize();
  await manager.add("TypeScript Basics", "Learn classes, interfaces, and types.");
  await manager.add("Async Functions", "Understand promises and await.");

  manager.list();
  await manager.update(1, "Learn classes, interfaces, types, and generics.");
  manager.search("TypeScript");
  await manager.delete(2);
  manager.list();
})();

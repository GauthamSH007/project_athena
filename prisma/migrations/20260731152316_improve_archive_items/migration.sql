-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_ArchiveItem" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "keywords" TEXT NOT NULL DEFAULT '',
    "filename" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_ArchiveItem" ("category", "createdAt", "description", "fileType", "filename", "id", "name") SELECT "category", "createdAt", "description", "fileType", "filename", "id", "name" FROM "ArchiveItem";
DROP TABLE "ArchiveItem";
ALTER TABLE "new_ArchiveItem" RENAME TO "ArchiveItem";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

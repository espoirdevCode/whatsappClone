-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Citation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "contenu" TEXT NOT NULL,
    "style" JSONB NOT NULL,
    "auteur_id" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "id_categorie" INTEGER,
    CONSTRAINT "Citation_auteur_id_fkey" FOREIGN KEY ("auteur_id") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Citation_id_categorie_fkey" FOREIGN KEY ("id_categorie") REFERENCES "Categorie" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Citation" ("auteur_id", "contenu", "created_at", "id", "id_categorie", "style") SELECT "auteur_id", "contenu", "created_at", "id", "id_categorie", "style" FROM "Citation";
DROP TABLE "Citation";
ALTER TABLE "new_Citation" RENAME TO "Citation";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

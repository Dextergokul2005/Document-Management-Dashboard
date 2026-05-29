import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const documentChunksTable = pgTable("document_chunks", {
  id: serial("id").primaryKey(),
  documentName: text("document_name").notNull(),
  chunkText: text("chunk_text").notNull(),
});

export const insertDocumentChunkSchema = createInsertSchema(documentChunksTable).omit({ id: true });
export type InsertDocumentChunk = z.infer<typeof insertDocumentChunkSchema>;
export type DocumentChunk = typeof documentChunksTable.$inferSelect;

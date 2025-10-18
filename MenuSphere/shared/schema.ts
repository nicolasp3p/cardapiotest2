import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const menuItems = pgTable("menu_items", {
  id: integer("id").primaryKey(),
  nome: text("nome").notNull(),
  descricao: text("descricao").notNull(),
  preco: real("preco").notNull(),
  categoria: text("categoria").notNull(),
});

export const insertMenuItemSchema = createInsertSchema(menuItems);
export type InsertMenuItem = z.infer<typeof insertMenuItemSchema>;
export type MenuItem = typeof menuItems.$inferSelect;

export interface CartItem extends MenuItem {
  quantidade: number;
}

export interface Category {
  nome: string;
  items: MenuItem[];
}

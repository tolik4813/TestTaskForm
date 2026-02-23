import { create } from "zustand";
import type { ItemFormValues } from "../schemas/item.schema";
import type { Item } from "../types/item.types";
import { generateItemId } from "../utils/generateId";

interface ItemStore {
  items: Item[];
  addItem: (item: ItemFormValues) => void;
  removeItem: (id: string) => void;
}

export const useItemStore = create<ItemStore>((set) => ({
  items: [],
  addItem: (payload: ItemFormValues) =>
    set((state) => ({
      items: [...state.items, { ...payload, id: generateItemId() }],
    })),
  removeItem: (id: string) =>
    set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}));
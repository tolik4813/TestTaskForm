import type { ItemFormValues } from "../schemas/item.schema";

export type Unit = "EACH" | "SQ-M";

/** Item in the store: form values + stable id for keys and remove */
export type Item = ItemFormValues & { id: string };

import { z } from "zod";
import { ITEM_CONSTANTS } from "../constants/item.constants";

export const UNITS_OPTIONS = ITEM_CONSTANTS.UNITS;

export const itemSchema = z.object({
  name: z.string().min(1, "Item name is required"),
  unit: z.enum(UNITS_OPTIONS, {  message: "Unit must be either EACH or SQ-M" }),
  laborUnitRate: z.number().min(0, "Labor unit rate must be 0 or greater").optional().default(0),
});

export type ItemFormValues = z.infer<typeof itemSchema>;
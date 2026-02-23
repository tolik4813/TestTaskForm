import { useState } from "react";
import { itemSchema, type ItemFormValues, UNITS_OPTIONS } from "../schemas/item.schema";
import { Field, FieldLabel } from "../../../shared/ui/field";
import { Input } from "../../../shared/ui/input";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "../../../shared/ui/select";
import { Button } from "../../../shared/ui/button";
import { useItemStore } from "../store/item.store";
import { toast } from "react-toastify";
import { ITEM_CONSTANTS } from "../constants/item.constants";


export default function ItemForm() {
    const { addItem } = useItemStore();
    const [item, setItem] = useState<ItemFormValues>(ITEM_CONSTANTS.INITIAL);
    const [fieldErrors, setFieldErrors] = useState<{
        name?: string[];
        unit?: string[];
        laborUnitRate?: string[];
    }>({});

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFieldErrors({});

        const result = itemSchema.safeParse(item);

        if (!result.success) {
            const errors = result.error.flatten().fieldErrors;
            setFieldErrors({
                name: errors.name,
                unit: errors.unit,
                laborUnitRate: errors.laborUnitRate,
            });
            // Inline errors are displayed below each field - no toast needed
            return;
        }

        try {
            addItem(result.data);
            toast.success("Item added successfully");
            setItem(ITEM_CONSTANTS.INITIAL);
            setFieldErrors({});
        } catch (error) {
            // Handle unexpected errors (e.g., storage issues, etc.)
            toast.error("Failed to add item. Please try again.");
            console.error("Error adding item:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4 items-end" noValidate>
            <Field className="col-span-1 sm:col-span-1 lg:col-span-2">
                <div className="flex flex-col items-start justify-between">
                    <FieldLabel htmlFor="item-name">Item</FieldLabel>
                    {fieldErrors.name && (
                        <span className="text-xs text-destructive mb-1">{fieldErrors.name[0]}</span>
                    )}
                </div>

                <Input
                    id="item-name"
                    required
                    value={item.name}
                    placeholder="Item name"
                    onChange={(e) => setItem({ ...item, name: e.target.value })}
                    aria-invalid={!!fieldErrors.name?.length}
                />
            </Field>

            <Field className="col-span-1 sm:col-span-1 lg:col-span-1">
                <div className="flex flex-col items-start justify-between">
                    <FieldLabel htmlFor="item-unit">Unit</FieldLabel>
                    {fieldErrors.unit && (
                        <span className="text-xs text-destructive mb-1">{fieldErrors.unit[0]}</span>
                    )}
                </div>
                <Select
                    required
                    value={item.unit}
                    onValueChange={(value) =>
                        setItem({ ...item, unit: value as ItemFormValues["unit"] })
                    }
                >
                    <SelectTrigger id="item-unit" aria-invalid={!!fieldErrors.unit?.length}>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {UNITS_OPTIONS.map((unit) => (
                            <SelectItem key={unit} value={unit}>
                                {unit}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </Field>

            <Field className="col-span-1 sm:col-span-1 lg:col-span-2">
                <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="item-rate">Labor Unit Rate</FieldLabel>
                    {fieldErrors.laborUnitRate && (
                        <span className="text-xs text-destructive mb-1" role="alert">{fieldErrors.laborUnitRate[0]}</span>
                    )}
                </div>
                <Input
                    id="item-rate"
                    type="number"
                    min={0}
                    required
                    value={item.laborUnitRate}
                    onChange={(e) => {
                        const num = Number(e.target.value);
                        setItem({ ...item, laborUnitRate: Number.isNaN(num) ? 0 : Math.max(0, num) });
                    }}
                    aria-invalid={!!fieldErrors.laborUnitRate?.length}
                />
            </Field>

            <Button type="submit" className="col-span-1 sm:col-span-2 lg:col-span-1 bg-green-500 hover:bg-green-700 cursor-pointer w-full h-10 sm:h-9">
                <span className="hidden sm:inline">Add Item</span>
                <span className="sm:hidden">Add</span>
            </Button>
        </form>
    );
}
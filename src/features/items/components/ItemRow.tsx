import type { Item } from "../types/item.types";
import { Input } from "../../../shared/ui/input";
import { Button } from "../../../shared/ui/button";
import { useItemStore } from "../store/item.store";
import { TableCell, TableRow } from "../../../shared/ui/table";
import { X } from "lucide-react";
import { memo, useState } from "react";
import { toast } from "react-toastify";

interface ItemRowProps {
  item: Item;
}

export default memo(function ItemRow({ item }: ItemRowProps) {
  const { removeItem } = useItemStore();
  const [isConfirming, setIsConfirming] = useState(false);

  const handleDelete = () => {
    if (isConfirming) {
      try {
        removeItem(item.id);
        toast.success("Item removed successfully");
      } catch (error) {
        toast.error("Failed to remove item. Please try again.");
        console.error("Error removing item:", error);
      }
      setIsConfirming(false);
    } else {
      setIsConfirming(true);
    }
  };

  const handleCancel = () => {
    setIsConfirming(false);
  };
  return (
    <TableRow className="hover:bg-muted/50 border-none">
      <TableCell>
        <Input
          readOnly
          value={item.name}
          className="cursor-default w-full border bg-background shadow-none"
          aria-label="Item name"
        />
      </TableCell>
      <TableCell>
        <Input
          readOnly
          value={item.unit}
          className="cursor-default w-full border bg-background shadow-none"
          aria-label="Unit"
        />
      </TableCell>
      <TableCell>
        <Input
          readOnly
          value={String(item.laborUnitRate)}
          className="cursor-default w-full border bg-background shadow-none"
          aria-label="Labor unit rate"
        />
      </TableCell>
      <TableCell className="text-center">
        {isConfirming ? (
          <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
            <Button
              type="button"
              onClick={handleDelete}
              className="bg-red-500 hover:bg-red-700 cursor-pointer text-xs px-1 sm:px-2 h-7 sm:h-8"
              aria-label="Confirm remove item"
            >
              <span className="hidden sm:inline">Delete</span>
              <X className="w-3 h-3 sm:hidden" aria-hidden />
            </Button>
            <Button
              type="button"
              onClick={handleCancel}
              variant="outline"
              className="text-xs px-1 sm:px-2 h-7 sm:h-8"
              aria-label="Cancel remove item"
            >
              <span className="sm:inline">Cancel</span>
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-700 cursor-pointer h-8 w-8 sm:w-auto sm:h-9 p-0 sm:p-2"
            aria-label="Remove item"
          >
            <X className="w-4 h-4" aria-hidden />
          </Button>
        )}
      </TableCell>
    </TableRow>
  );
});

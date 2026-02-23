import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../shared/ui/table";
import { useItemStore } from "../store/item.store";
import ItemRow from "./ItemRow";

export function ItemsList() {
  const { items } = useItemStore();

  return (
    <div className="w-full overflow-x-auto">
      <Table className="border border-border rounded-lg [&_tbody_td]:pl-2 [&_tbody_td]:pr-2 sm:[&_tbody_td]:pl-3 sm:[&_tbody_td]:pr-3 min-w-[500px] sm:min-w-[600px]">
        <TableHeader>
          <TableRow className="bg-muted hover:bg-muted [&_th]:py-2 sm:[&_th]:py-3 [&_th]:px-2 sm:[&_th]:px-4">
            <TableHead className="text-muted-foreground font-bold min-w-[180px] sm:min-w-[200px] text-sm sm:text-base">Item</TableHead>
            <TableHead className="text-muted-foreground font-bold min-w-[80px] sm:min-w-[100px] text-sm sm:text-base">Unit</TableHead>
            <TableHead className="text-muted-foreground font-bold min-w-[120px] sm:min-w-[150px] text-sm sm:text-base">Labor Unit Rate</TableHead>
            <TableHead className="text-center text-muted-foreground font-bold min-w-[80px] sm:min-w-[100px] text-sm sm:text-base">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="bg-card">
          {items.map((item) => (
            <ItemRow key={item.id} item={item} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
  
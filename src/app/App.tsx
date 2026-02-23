import "./app.css";
import { ToastContainer } from "react-toastify";
import ItemForm from "../features/items/components/ItemForm";
import { useItemStore } from "../features/items/store/item.store";
import { ItemsList } from "../features/items/components/ItemsList";

function App() {
  const { items } = useItemStore();

  return (
    <div className="w-full min-h-screen flex justify-center items-start sm:items-center p-2 sm:p-4 py-4 sm:py-8">
      <ToastContainer position="top-center" />
      <div className="w-full max-w-4xl bg-card rounded-lg p-3 sm:p-4 md:p-6 lg:p-8 flex flex-col gap-3 sm:gap-4 md:gap-6 m-auto shadow-lg">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-center sm:text-left">Primary Items</h1>
        <ItemForm />
        {items.length > 0 && <ItemsList />}
      </div>
    </div>
  );
}

export default App
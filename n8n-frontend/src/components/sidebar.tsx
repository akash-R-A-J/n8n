import type { SiderbarItemType } from "../interfaces/canvas";

// flowcanvas sidebar
export const CanvasSidebar = ({ item }: { item: SiderbarItemType }) => {
  const handleDragStart = (event: any) => {
    event.dataTransfer.setData(
      "application/json",
      JSON.stringify({ id: item.id, label: item.label, type: item.type }) // type = "action" | "trigger"
    );
    console.log("drag started", item);
  };

  // customize this with triggers and actions
  return (
    <div
      className="px-4 py-2 text-wrap bg-gray-800 text-gray-200 hover:bg-gray-600 transition min-h-10 min-w-25 items-center justify-center border-b"
      draggable="true"
      id="dragTarget"
      onDragStart={handleDragStart}
    >
      <div className="font-semibold">{item.label}</div>
      <span className="text-xs text-gray-300">{" " + item.description}</span>
    </div>
  );
};

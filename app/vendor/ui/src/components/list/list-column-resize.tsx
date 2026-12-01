import { ResizableHandle } from "../resizable/resizable-handle";
import { useResize } from "../resizable/use-resize";

const RESIZE_STEP = 2;
const PERCENT = 100;

export function ListColumnResize({
  label,
  value,
  onValueChange,
  onReset,
  min,
  max,
}: {
  label: string;
  value: number;
  onValueChange: (value: number) => void;
  onReset: () => void;
  min: number;
  max: number;
}) {
  const { dragging, handleProps } = useResize({
    elastic: true,
    max,
    measure: (handle) => {
      const container = handle.closest<HTMLElement>('[data-slot="list-header"]');
      if (!container) return null;
      const cells = [...container.children].filter(
        (cell) => cell.getAttribute("role") === "columnheader",
      );
      const available = cells.reduce((sum, cell) => sum + cell.getBoundingClientRect().width, 0);
      if (available <= 0) return null;
      return { container, unitsPerPixel: PERCENT / available };
    },
    min,
    onChange: onValueChange,
    onReset,
    step: RESIZE_STEP,
    value,
  });
  return (
    <ResizableHandle
      {...handleProps}
      aria-label={label}
      dragging={dragging}
      variant="column"
      className="absolute inset-y-0 -right-1 z-20 w-2"
    />
  );
}

import { useEffect, useRef, useState } from "react";
import * as fabric from "fabric";
import { useMutation } from "@tanstack/react-query";
import { drawingService } from "@/services/drawingService";

const COLORS = ["#2b2147", "#e893ad", "#7b6fd6", "#9ad0ec", "#f6c453", "#ffffff"];

interface DrawingCanvasProps {
  title: string;
  editable: boolean;
}

export const DrawingCanvas = ({ title, editable }: DrawingCanvasProps) => {
  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<fabric.Canvas | null>(null);
  const [color, setColor] = useState(COLORS[1]);
  const [brushSize, setBrushSize] = useState(4);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const saveMutation = useMutation({
    mutationFn: (canvasData: string) => drawingService.save(canvasData),
    onSuccess: () => setSavedAt(new Date()),
  });

  useEffect(() => {
    if (!canvasElRef.current) return;

    const canvas = new fabric.Canvas(canvasElRef.current, {
      isDrawingMode: editable,
      width: canvasElRef.current.parentElement?.clientWidth || 280,
      height: 180,
      backgroundColor: "#ffffff",
    });

    canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
    canvas.freeDrawingBrush.color = color;
    canvas.freeDrawingBrush.width = brushSize;

    fabricRef.current = canvas;

    return () => {
      canvas.dispose();
      fabricRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editable]);

  useEffect(() => {
    const canvas = fabricRef.current;
    if (!canvas || !canvas.freeDrawingBrush) return;
    canvas.freeDrawingBrush.color = color;
    canvas.freeDrawingBrush.width = brushSize;
  }, [color, brushSize]);

  const handleClear = () => {
    fabricRef.current?.clear();
    if (fabricRef.current) {
      fabricRef.current.backgroundColor = "#ffffff";
      fabricRef.current.renderAll();
    }
  };

  const handleSave = () => {
    if (!fabricRef.current) return;
    const dataUrl = fabricRef.current.toDataURL({ format: "png", multiplier: 1 });
    saveMutation.mutate(dataUrl);
  };

  return (
    <div className="pixel-panel flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="text-[11px]">{title}</h2>
        {editable && (
          <div className="flex items-center gap-1">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`h-4 w-4 rounded-pixel border-2 ${
                  color === c ? "border-pact-purple" : "border-pact-night/30"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
            <input
              type="range"
              min={1}
              max={10}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="ml-1 w-12"
            />
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-pixel border-2 border-pact-night">
        <canvas ref={canvasElRef} />
      </div>

      {editable && (
        <div className="flex items-center justify-between">
          <button onClick={handleClear} className="pixel-btn !px-2 !py-1 text-[9px]">
            Clear
          </button>
          <div className="flex items-center gap-2">
            {savedAt && <span className="text-[8px] text-pact-night/40">Saved!</span>}
            <button onClick={handleSave} className="pixel-btn-primary !px-3 !py-1 text-[9px]">
              Save Doodle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

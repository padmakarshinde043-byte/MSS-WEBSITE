import React, { useRef, useState, useEffect } from 'react';
import { PenTool, Upload, Trash2, Check } from 'lucide-react';

interface SignaturePadInputProps {
  value: string;
  onChange: (dataUrl: string) => void;
}

export const SignaturePadInput: React.FC<SignaturePadInputProps> = ({ value, onChange }) => {
  const [mode, setMode] = useState<'draw' | 'upload'>('draw');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const hasStrokeRef = useRef<boolean>(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || mode !== 'draw') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [mode]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    isDrawingRef.current = true;
    hasStrokeRef.current = true;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const finishDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (!canvas || !hasStrokeRef.current) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      setErrorMsg('');
      onChange(dataUrl);
    } catch {
      setErrorMsg('स्वाक्षरी जतन करताना त्रुटी आली.');
    }
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
    hasStrokeRef.current = false;
    setErrorMsg('');
    onChange('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('कृपया वैध स्वाक्षरी फोटो (JPG किंवा PNG) निवडा.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 420;
        const maxH = 160;
        const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
        const w = Math.max(120, Math.round(img.width * ratio));
        const h = Math.max(48, Math.round(img.height * ratio));
        const offscreen = document.createElement('canvas');
        offscreen.width = w;
        offscreen.height = h;
        const ctx = offscreen.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          onChange(offscreen.toDataURL('image/jpeg', 0.85));
        }
      };
      img.onerror = () => setErrorMsg('स्वाक्षरी फोटो वाचता आला नाही.');
      img.src = typeof reader.result === 'string' ? reader.result : '';
    };
    reader.onerror = () => setErrorMsg('फाईल वाचताना त्रुटी आली.');
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setMode('draw')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
            mode === 'draw'
              ? 'mss-btn-royal-blue'
              : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#FFF7ED]'
          }`}
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>स्क्रीनवर स्वाक्षरी करा</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('upload')}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
            mode === 'upload'
              ? 'mss-btn-royal-blue'
              : 'bg-white text-[#1E293B] border-[#E2E8F0] hover:bg-[#FFF7ED]'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>स्वाक्षरी फोटो अपलोड करा</span>
        </button>
      </div>

      {mode === 'draw' ? (
        <div className="space-y-2">
          <div className="relative bg-white border-2 border-dashed border-[#CBD5E1] rounded-xl overflow-hidden">
            <canvas
              ref={canvasRef}
              width={440}
              height={150}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrawing}
              onPointerCancel={finishDrawing}
              className="w-full h-[132px] sm:h-[145px] touch-none cursor-crosshair block bg-white"
            />
            {!value && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs sm:text-sm text-[#94A3B8] font-medium">
                येथे बोटाने किंवा माऊसने आपली स्वाक्षरी काढा
              </span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            {value ? (
              <span className="text-xs font-semibold text-[#10945D] inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                स्वाक्षरी नोंदवली गेली आहे
              </span>
            ) : (
              <span className="text-xs text-[#64748B]">पांढऱ्या जागेत स्पष्ट स्वाक्षरी करा</span>
            )}
            <button
              type="button"
              onClick={handleClearCanvas}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#FFF7ED] border border-[#E2E8F0] text-xs font-bold text-[#C2410C] inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>पुसून टाका</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-[#CBD5E1] hover:border-[#1E40AF] bg-white rounded-xl p-4 text-center cursor-pointer transition-colors"
          >
            <Upload className="w-5 h-5 text-[#1E40AF] mx-auto mb-1" />
            <p className="text-xs sm:text-sm font-bold text-[#1E293B]">
              {value ? 'दुसरी स्वाक्षरी फाईल निवडण्यासाठी क्लिक करा' : 'स्वाक्षरीचा फोटो निवडण्यासाठी क्लिक करा'}
            </p>
            <p className="text-xs text-[#64748B] mt-0.5">JPG / PNG (पांढऱ्या कागदावरील स्पष्ट स्वाक्षरी)</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        </div>
      )}

      {value && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={value}
              alt="सभासदाची स्वाक्षरी प्रिव्ह्यू"
              className="h-12 w-36 object-contain border border-[#E2E8F0] rounded-lg bg-white p-1 shrink-0"
            />
            <span className="text-xs font-semibold text-[#10945D]">स्वाक्षरी प्रिव्ह्यू तयार आहे</span>
          </div>
          <button
            type="button"
            onClick={handleClearCanvas}
            className="text-xs font-bold text-[#C2410C] hover:underline shrink-0 cursor-pointer"
          >
            काढा
          </button>
        </div>
      )}

      {errorMsg && (
        <p className="text-xs font-semibold text-[#C2410C]">{errorMsg}</p>
      )}
    </div>
  );
};

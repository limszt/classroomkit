
import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Link as LinkIcon, RefreshCcw } from 'lucide-react';

export const QRGenerator: React.FC = () => {
  const [url, setUrl] = useState('');
  const qrRef = useRef<HTMLDivElement>(null);

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = "classroom-qr.png";
      link.href = url;
      link.click();
    }
  };

  return (
    <div className="flex flex-col items-center max-w-lg mx-auto bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
      <div className="w-full mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">연결할 URL 주소</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <LinkIcon className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-slate-50 p-8 rounded-2xl border border-dashed border-slate-200 mb-6 min-h-[250px] flex items-center justify-center w-full" ref={qrRef}>
        {url ? (
          <QRCodeCanvas
            value={url}
            size={200}
            level="H"
            includeMargin={true}
            className="shadow-sm bg-white p-2 rounded-lg"
          />
        ) : (
          <div className="text-slate-400 flex flex-col items-center text-center">
            <RefreshCcw className="w-12 h-12 mb-2 opacity-20" />
            <p>URL을 입력하면<br/>여기에 QR코드가 생성됩니다.</p>
          </div>
        )}
      </div>

      {url && (
        <div className="flex gap-4 w-full">
          <button
            onClick={downloadQR}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            이미지 저장하기
          </button>
          <button
            onClick={() => setUrl('')}
            className="px-6 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
          >
            초기화
          </button>
        </div>
      )}
    </div>
  );
};

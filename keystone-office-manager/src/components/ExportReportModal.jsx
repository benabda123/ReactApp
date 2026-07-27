import React, { useState } from 'react';

export default function ExportReportModal({ isOpen, onClose, onExport }) {
  const [format, setFormat] = useState('PDF');

  if (!isOpen) return null;

  const handleDownload = () => {
    onExport(format);
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div class="bg-surface-container-lowest dark:bg-slate-900 border border-outline-variant dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl animate-scale-up">
        <div class="flex justify-between items-center pb-4 border-b border-outline-variant dark:border-slate-800">
          <h3 class="font-headline font-bold text-lg text-primary dark:text-white">Export Executive Report</h3>
          <button onClick={onClose} class="text-on-surface-variant hover:text-primary"><span class="material-symbols-outlined">close</span></button>
        </div>
        <div class="py-4 space-y-4">
          <p class="text-xs text-on-surface-variant dark:text-slate-400">Select report parameters for export:</p>
          <div class="space-y-2">
            <label class="flex items-center gap-3 p-3 bg-surface-container-low dark:bg-slate-800 rounded-xl cursor-pointer">
              <input type="radio" name="export-format" value="PDF" checked={format === 'PDF'} onChange={() => setFormat('PDF')} class="text-primary focus:ring-primary"/>
              <span class="text-sm font-semibold text-on-surface dark:text-white">PDF Executive Summary</span>
            </label>
            <label class="flex items-center gap-3 p-3 bg-surface-container-low dark:bg-slate-800 rounded-xl cursor-pointer">
              <input type="radio" name="export-format" value="CSV" checked={format === 'CSV'} onChange={() => setFormat('CSV')} class="text-primary focus:ring-primary"/>
              <span class="text-sm font-semibold text-on-surface dark:text-white">CSV Raw Data Export</span>
            </label>
          </div>
          <div class="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} class="px-4 py-2 border border-outline-variant rounded-xl text-xs font-semibold">Cancel</button>
            <button onClick={handleDownload} class="px-5 py-2 bg-primary dark:bg-sky-600 text-white rounded-xl text-xs font-semibold flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">download</span> Download Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

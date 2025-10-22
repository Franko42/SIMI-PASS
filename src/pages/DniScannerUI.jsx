// src/components/DniScannerUI.jsx
import React, { useState } from "react";
import DniScanner from "../components/DniScanner";

export default function DniScannerUI() {
  const [result, setResult] = useState(null);
  const [scannerKey, setScannerKey] = useState(0); // used to reset scanner

  const handleReset = () => {
    setResult(null);
    setScannerKey(prev => prev + 1); // force DniScanner to re-mount
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-4 space-y-4">
        <h2 className="text-xl font-semibold text-center">Argentine DNI Scanner</h2>

        {!result && (
          <DniScanner
            key={scannerKey}
            onResult={(text) => setResult(text)}
          />
        )}

        {result && (
          <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-green-800">
            <h3 className="font-medium mb-2">Scan Result:</h3>
            <pre className="text-sm break-words">{result}</pre>
          </div>
        )}

        {result && (
          <button
            onClick={handleReset}
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Scan Another DNI
          </button>
        )}

        <p className="text-xs text-gray-500 text-center">
          Tips: Use good lighting, hold the card steady, and fill most of the frame.
        </p>
      </div>
    </div>
  );
}

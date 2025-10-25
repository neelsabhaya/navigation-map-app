'use client';
import { useState } from 'react';

export default function MapControls({ onCenterClick, onResetView }) {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="absolute top-6 right-6 z- space-y-2">
      <button
        onClick={onCenterClick}
        className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg shadow-md hover:shadow-lg hover:border-blue-500 flex items-center justify-center text-lg transition"
        title="Center on current location"
      >
        📍
      </button>

      <button
        onClick={onResetView}
        className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg shadow-md hover:shadow-lg hover:border-blue-500 flex items-center justify-center text-lg transition"
        title="Reset to default view"
      >
        🔄
      </button>

      <button
        onClick={() => setShowHelp(!showHelp)}
        className="w-10 h-10 bg-white border-2 border-gray-300 rounded-lg shadow-md hover:shadow-lg hover:border-blue-500 flex items-center justify-center text-lg transition"
        title="Show help"
      >
        ?
      </button>

      {showHelp && (
        <div className="absolute top-14 right-0 bg-white rounded-lg shadow-lg p-4 w-48 text-sm border border-gray-300">
          <p className="font-bold mb-2 text-gray-800">Map Controls</p>
          <ul className="space-y-1 text-gray-600">
            <li>🖱️ <strong>Click</strong> - Select location</li>
            <li>🔄 <strong>Scroll</strong> - Zoom in/out</li>
            <li>🖐️ <strong>Drag</strong> - Move map</li>
            <li>📍 <strong>Button</strong> - Center on you</li>
          </ul>
        </div>
      )}
    </div>
  );
}

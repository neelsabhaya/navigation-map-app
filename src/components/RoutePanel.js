'use client';
import { calculateFuelCost, formatDuration } from '@/services/routingService';
import { useState } from 'react';

export default function RoutePanel({ distance, duration, steps, fuelDefaults, onReset }) {
  const [fuelPrice, setFuelPrice] = useState(fuelDefaults.price);
  const [efficiency, setEfficiency] = useState(fuelDefaults.efficiency);

  const fuel = calculateFuelCost(distance, fuelPrice, efficiency);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[1100] w-full max-w-[95vw] md:max-w-md bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 flex flex-col gap-4 animate-in slide-in-from-bottom-6">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-blue-700">Your Route</h2>
        <button onClick={onReset} className="text-gray-500 hover:text-red-600 text-lg">Reset ✖</button>
      </div>
      <div className="flex items-center gap-6 text-lg">
        <span>🛣️ <b>{distance}</b> km</span>
        <span>⏱️ <b>{formatDuration(duration)}</b></span>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm">Fuel Price ($/L):</label>
        <input type="number" value={fuelPrice} step="0.01" className="w-20 p-1 border rounded" onChange={e=>setFuelPrice(e.target.value)} />
        <label className="text-sm">Efficiency (km/L):</label>
        <input type="number" value={efficiency} step="0.1" className="w-20 p-1 border rounded" onChange={e=>setEfficiency(e.target.value)} />
      </div>
      <div>
        <span className="text-blue-800">Total Fuel Cost: <b>${fuel.totalCost}</b></span>
        <span className="ml-4 text-gray-700 text-xs">({fuel.fuelNeeded}L, {fuel.costPerKm} $/km)</span>
      </div>
      <hr className="my-2"/>
      <div>
        <div className="text-md font-bold mb-2">Directions:</div>
        <ol className="pl-5 list-decimal text-sm text-gray-800 space-y-1">
          {steps.map((step, i) => (
            <li key={i}>
              {step.instruction} <span className="italic">({step.distance}km, {formatDuration(step.duration)})</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

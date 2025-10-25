export const getRoute = async (start, end, profile = 'driving') => {
  const url = `https://router.project-osrm.org/route/v1/${profile}/${start.lng},${start.lat};${end.lng},${end.lat}?geometries=geojson&overview=full&steps=true&alternatives=true`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.code !== 'Ok') throw new Error('Routing failed');
    const route = data.routes[0];
    return {
      distance: (route.distance / 1000).toFixed(2),
      duration: Math.round(route.duration / 60),
      geometry: route.geometry.coordinates,
      steps: route.legs[0].steps.map(step => ({
        instruction: step.maneuver.instruction || step.maneuver.type,
        distance: (step.distance / 1000).toFixed(2),
        duration: Math.round(step.duration / 60)
      })),
      alternatives: data.routes.slice(1, 3).map(r => ({
        distance: (r.distance / 1000).toFixed(2),
        duration: Math.round(r.duration / 60),
        geometry: r.geometry.coordinates
      }))
    };
  } catch (error) {
    console.error('Routing error:', error);
    throw error;
  }
};

export const calculateFuelCost = (distanceKm, fuelPricePerLiter, vehicleEfficiency) => {
  const fuelNeeded = distanceKm / vehicleEfficiency;
  const totalCost = fuelNeeded * fuelPricePerLiter;
  return {
    fuelNeeded: fuelNeeded.toFixed(2),
    totalCost: totalCost.toFixed(2),
    costPerKm: (totalCost / distanceKm).toFixed(2)
  };
};

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins} min`;
};

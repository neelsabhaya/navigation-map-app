'use client';
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import MapControls from '@/components/MapControls';
import RoutePanel from '@/components/RoutePanel';
import { getRoute } from '@/services/routingService';
import SearchBar from "@/components/SearchBar";


const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p className="mt-4 text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

export default function MapPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  // Map & location state
  const [center, setCenter] = useState([40.7128, -74.0060]);
  const [isLoadingLocation, setIsLoadingLocation] = useState(true);
  const [userLocation, setUserLocation] = useState(null);

  // Routing state
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [route, setRoute] = useState(null);
  const [altRoutes, setAltRoutes] = useState([]);
  const [routeSteps, setRouteSteps] = useState([]);
  const [loadingRoute, setLoadingRoute] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    }
  }, [user, loading, router]);

  // GPS geolocation
  useEffect(() => {
    let mounted = true;

    if (!loading && user) {
      if (navigator.geolocation) {
        // initial state is already `true` from useState; avoid synchronous setState inside effect
        navigator.geolocation.getCurrentPosition(
          (position) => {
            if (!mounted) return;
            const { latitude, longitude } = position.coords;
            const userCoords = [latitude, longitude];
            setCenter(userCoords);
            setUserLocation(userCoords);
            setIsLoadingLocation(false);
          },
          () => {
            if (!mounted) return;
            setIsLoadingLocation(false);
          },
          { enableHighAccuracy: true, timeout: 5000 }
        );
      } else {
        // Defer to avoid synchronous setState inside effect body
        setTimeout(() => { if (mounted) setIsLoadingLocation(false); }, 0);
      }
    }

    return () => {
      mounted = false;
    };
  }, [loading, user]);

  // Logout button
  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
      alert('Failed to logout. Please try again.');
    }
  };

  // Click: handle point selection for route
  const handlePointSelect = async (point) => {
    if (!startPoint) {
      setStartPoint(point);
      setEndPoint(null);
      setRoute(null);
      setAltRoutes([]);
      setRouteSteps([]);
    } else if (!endPoint) {
      setEndPoint(point);
      setLoadingRoute(true);
      try {
        const data = await getRoute(startPoint, point);
        setRoute({ geometry: data.geometry, distance: data.distance, duration: data.duration });
        setAltRoutes(data.alternatives);
        setRouteSteps(data.steps);
      } catch (error) {
        alert('Could not fetch route');
      }
      setLoadingRoute(false);
    }
  };

  const handleResetRoute = () => {
    setStartPoint(null);
    setEndPoint(null);
    setRoute(null);
    setAltRoutes([]);
    setRouteSteps([]);
  };

  // Center on user GPS
  const handleCenterClick = () => {
    if (userLocation) {
      setCenter([...userLocation]);
    } else {
      alert('Location not available. Please allow location access.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="mt-4 text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-100 to-purple-100">
      <SearchBar onResultSelect={coords => setCenter([coords.lat, coords.lng])} />
      {/* Header */}
      <header className="bg-white shadow-md z-20 shrink-0">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-blue-600">🗺️ Navigation Map</h1>
            {isLoadingLocation && (
              <span className="text-xs sm:text-sm text-gray-500 animate-pulse">Getting your location...</span>
            )}
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-600">Logged in as</p>
              <p className="text-sm font-semibold text-gray-800">{user.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 transform hover:scale-105 shadow-md"
            >Logout</button>
          </div>
        </div>
      </header>

      {/* Map + UI overlays */}
      <div className="flex-1 relative overflow-hidden">
        <Map
          center={center}
          startPoint={startPoint}
          endPoint={endPoint}
          onPointSelect={handlePointSelect}
          route={route}
          altRoutes={altRoutes}
        />

        <MapControls onCenterClick={handleCenterClick} onResetView={handleResetRoute} />

        {/* Route info/fuel/cost panel */}
        {route && (
          <RoutePanel
            distance={route.distance}
            duration={route.duration}
            steps={routeSteps}
            fuelDefaults={{ price: 1.5, efficiency: 14 }}
            onReset={handleResetRoute}
          />
        )}
        {loadingRoute && (
          <div className="absolute top-0 left-0 w-full flex justify-center p-6 pointer-events-none z-50">
            <div className="bg-white/80 rounded-lg shadow px-3 py-2 text-blue-800 font-bold animate-pulse">Calculating route…</div>
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-xs z-[100]">
          <h4 className="font-bold text-sm text-gray-800 mb-2">💡 How To Use</h4>
          <ul className="text-xs text-gray-700 space-y-1">
            <li>1️⃣ Click your starting point</li>
            <li>2️⃣ Click your destination</li>
            <li>3️⃣ Route will appear automatically</li>
            <li>🟢 Start marker, 🔴 End marker</li>
            <li>💲 Fuel estimator in route panel</li>
            <li>Reset to plan another route</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

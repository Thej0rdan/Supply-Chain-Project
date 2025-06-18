'use client'
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import Navbar from '@/components/Navbar';
import L from 'leaflet';

//Default
L.Icon.Default.imagePath = '/images/';

const TrackOrder = () => {
  const [orderLocation, setOrderLocation] = useState({
    lat: 6.67,
    lng: 3.16,
    status: 'Processing'
  });

  useEffect(() => {
    const fetchOrderLocation = async () => {
      try {
        const response = await fetch('/api/track-order');
        const data = await response.json();
        if (data.location) {
          setOrderLocation(data.location);
        }
      } catch (error) {
        console.error('Error fetching order location:', error);
      }
    };

    fetchOrderLocation();
    // Poll for updates every 30 seconds
    const interval = setInterval(fetchOrderLocation, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-[80vh] px-6 md:px-16 lg:px-32 py-8">
        <h1 className="text-2xl font-medium mb-6">Track Your Order</h1>
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <p className="text-lg">Status: <span className="text-blue-600">{orderLocation.status}</span></p>
        </div>
        <div className="h-[500px] rounded-lg overflow-hidden">
          <MapContainer
            center={[orderLocation.lat, orderLocation.lng]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[orderLocation.lat, orderLocation.lng]}>
              <Popup>
                Your order is here!
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </>
  );
};

export default TrackOrder;
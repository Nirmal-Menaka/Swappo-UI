import React, { useEffect, useState, useRef } from 'react';

const Gmap = ({ onClose }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null); // Track the current displayed location
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);  // Use state to store the map instance
  let autocomplete;
  let userLocationMarker; // Store the marker for the user's location

  useEffect(() => {
    let googleMapsLoaded = false;

    if (!window.google || !window.google.maps) {
      const script = document.createElement('script');
      script.src = `https://maps.gomaps.pro/maps/api/js?key=&libraries=geometry,places&callback=initMap`;
      script.async = true;
      script.defer = true;
      script.onload = () => { googleMapsLoaded = true; };
      document.body.appendChild(script);

      window.initMap = initMap;
      return () => {
        if (googleMapsLoaded) {
          const mapContainer = mapRef.current;
          if (map && mapContainer) {
            map.setCenter({ lat: 0, lng: 0 });
            map.setZoom(1);
            map.destroy();
            mapContainer.innerHTML = '';
          }
        }
        delete window.initMap;
      };
    } else {
      initMap();
    }
  }, []);

  const initMap = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ lat: latitude, lng: longitude });
          setCurrentLocation({ lat: latitude, lng: longitude }); // Initially set current location to user's location
          setLocationError(null);

          // Initialize the map with the user's location
          const mapInstance = new window.google.maps.Map(mapRef.current, {
            center: { lat: latitude, lng: longitude },
            zoom: 13,
          });

          setMap(mapInstance); // Set the map in state

          // Add a marker for the user's location
          userLocationMarker = new window.google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: mapInstance,
            title: "Your Location",
            icon: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png", // Use the default blue location icon
          });

          const input = document.getElementById('pac-input');
          autocomplete = new window.google.maps.places.Autocomplete(input);
          autocomplete.bindTo('bounds', mapInstance);

          autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();
            if (!place.geometry) {
              console.log("No details available for the input: '" + place.name + "'");
              return;
            }

            // Update the map with the searched location
            if (place.geometry.viewport) {
              mapInstance.fitBounds(place.geometry.viewport);
            } else {
              mapInstance.setCenter(place.geometry.location);
              mapInstance.setZoom(17);
            }

            new window.google.maps.Marker({
              position: place.geometry.location,
              map: mapInstance,
            });

            // Update current location with searched location
            setCurrentLocation({
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng(),
            });
          });
        },
        () => {
          setLocationError("Unable to retrieve your location.");
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  };

  const closeMap = () => {
    onClose(); // Call the close function passed from the parent
  };

  const setLocation = () => {
    if (currentLocation && map) { // Use currentLocation for setting location
      map.setCenter(currentLocation);
      map.setZoom(13);
    }
  };

  const centerMapToUserLocation = () => {
    if (userLocation && map) {
      // Center the map to the user's current location
      map.setCenter(userLocation);
      map.setZoom(13);

      // Update the currentLocation state with user's current location
      setCurrentLocation(userLocation);

      // Check if the user location marker already exists
      if (userLocationMarker) {
        // Update the marker position if it already exists
        userLocationMarker.setPosition(userLocation);
      } else {
        // If the marker doesn't exist, create a new one
        userLocationMarker = new window.google.maps.Marker({
          position: userLocation,
          map: map,
          title: "Your Location",
          icon: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png", // Use the default blue location icon
        });
      }
    }
  };

  return (
    <div>
      <div
        style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: '1000',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'white',
            width: '60%',
            minWidth:'1000px',
            height: '80%',
            borderRadius: '8px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <input
              id="pac-input"
              type="text"
              placeholder="Search for a location"
              style={{
                padding: '8px',
                width: '1000px', // Set width to 300px
                boxSizing: 'border-box',
              }}
            />
            {userLocation && ( // Show "My Current Location" button only if userLocation is available
              <button
                onClick={centerMapToUserLocation}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#111424',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  marginLeft: '10px',
                  width: '30%',
                }}
              >
                My Current Location
              </button>
            )}
            <button
              onClick={setLocation}
              style={{
                padding: '8px 16px',
                backgroundColor: '#111424',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                marginLeft: '10px',
                width: '30%',
              }}
            >
              Set Location
            </button>
            <button
              onClick={closeMap}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                marginLeft: '10px',
              }}
            >
              Close
            </button>
          </div>

          {currentLocation && ( // Only display if currentLocation is available
            <div style={{ marginBottom: '10px' }}>
              <p>
                <strong> Location Coordinates:</strong>
              </p>
              <p>Latitude: {currentLocation.lat}</p>
              <p>Longitude: {currentLocation.lng}</p>
            </div>
          )}

          <div
            ref={mapRef}
            style={{
              width: '100%',
              height: '100%',
              border: '1px solid #ddd',
              marginBottom: '10px',
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Gmap;

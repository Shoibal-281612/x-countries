import React, { useState, useEffect } from 'react';
import axios from 'axios';

const LocationSelector = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      setLoading(true);
      try {
        const response = await axios.get('https://crio-location-selector.onrender.com/countries');
        setCountries(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch countries.');
      } finally {
        setLoading(false);
      }
    };
    fetchCountries();
  }, []);

  const handleCountryChange = async (event) => {
    const country = event.target.value;
    setSelectedCountry(country);
    setSelectedState('');
    setSelectedCity('');
    setStates([]);
    setCities([]);

    if (country) {
      setLoading(true);
      try {
        const response = await axios.get(`https://crio-location-selector.onrender.com/country=${country}/states`);
        setStates(response.data);
        setError(null);
      } catch (err) {
        setError(`Failed to fetch states for ${country}.`);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleStateChange = async (event) => {
    const state = event.target.value;
    setSelectedState(state);
    setSelectedCity('');
    setCities([]);

    if (state) {
      setLoading(true);
      try {
        const response = await axios.get(`https://crio-location-selector.onrender.com/country=${selectedCountry}/state=${state}/cities`);
        setCities(response.data);
        setError(null);
      } catch (err) {
        setError(`Failed to fetch cities for ${state}.`);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  return (
    <div>
      <h1><center>Select Location</center></h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div style={{ display: 'flex', justifyContent: 'center', gap:'20px', padding:'10px' }}>
        {/* Country Dropdown */}
        <select value={selectedCountry} onChange={handleCountryChange}>
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        {/* State Dropdown */}
        <select value={selectedState} onChange={handleStateChange} disabled={!selectedCountry}>
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* City Dropdown */}
        <select value={selectedCity} onChange={handleCityChange} disabled={!selectedState}>
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {selectedCity && (
        <h2 style={{ marginTop: '20px' }}><center>
          You selected {selectedCity}, {selectedState}, {selectedCountry}</center>
        </h2>
      )}
    </div>
  );
};

export default LocationSelector;
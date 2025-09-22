'use client';

import React, { useState } from 'react';
import { regions } from '../store/data';
import { District } from '../store/data';
import { districts as allDistricts } from '../store/data';

export default function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegion(e.target.value);
    setSelectedDistrict(''); // Reset district on region change
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDistrict(e.target.value);
  };

  const districtOptions: District[] = selectedRegion ? allDistricts[selectedRegion] || [] : [];

  return (
    <main className="p-6 max-w-xl mx-auto">

      <div className="mb-4">
        <label className="block mb-2 font-medium">Shaharni</label>
        <select
          value={selectedRegion}
          onChange={handleRegionChange}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="">Shahar</option>
          {regions.map((region) => (
            <option key={region.value} value={region.value}>
              {region.label}
            </option>
          ))}
        </select>
      </div>

      {selectedRegion && (
        <div className="mb-4">
          <label className="block mb-2 font-medium">Tuman</label>
          <select
            value={selectedDistrict}
            onChange={handleDistrictChange}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">Tuman</option>
            {districtOptions.map((district) => (
              <option key={district.value} value={district.value}>
                {district.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </main>
  );
}

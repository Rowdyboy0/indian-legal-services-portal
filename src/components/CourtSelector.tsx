import React, { useState } from "react";
import { courtHierarchy as rawCourtHierarchy } from "../data/courtHierarchy";

/*
  Force a safe, explicit shape for the hierarchy so TypeScript can index it
  without "element implicitly has an 'any' type" errors.
  Adjust Record types if your data shape differs.
*/
type CourtHierarchy = Record<string, Record<string, string[]>>;
const courtHierarchy = rawCourtHierarchy as CourtHierarchy;

type StateKey = keyof typeof courtHierarchy;
type DistrictKey = string;
type Complex = string;

export default function CourtSelector() {
  const [selectedState, setSelectedState] = useState<StateKey | "">("");
  const [selectedDistrict, setSelectedDistrict] = useState<DistrictKey | "">("");

  const states = Object.keys(courtHierarchy) as StateKey[];

  // guards narrow the types before indexing so TS is satisfied
  const districts: string[] = selectedState
    ? Object.keys(courtHierarchy[selectedState])
    : [];

  const complexes: Complex[] =
    selectedState && selectedDistrict
      ? (courtHierarchy[selectedState]?.[selectedDistrict] ?? [])
      : [];

  return (
    <div className="flex flex-col gap-4">
      <select
        onChange={(e) => {
          setSelectedState(e.target.value as StateKey);
          setSelectedDistrict("");
        }}
        value={selectedState}
      >
        <option value="">Select State</option>
        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      {selectedState && (
        <select
          onChange={(e) => setSelectedDistrict(e.target.value)}
          value={selectedDistrict}
        >
          <option value="">Select District</option>
          {districts.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
      )}

      {selectedDistrict && (
        <select>
          <option value="">Select Court Complex</option>
          {complexes.map((complex) => (
            <option key={complex} value={complex}>
              {complex}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
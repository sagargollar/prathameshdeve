import React from 'react';

const ITEMS = [
  'Sony FX3 Cinema Line',
  'DJI Mavic 3 Aerials',
  'DJI Avata 2 FPV',
  'DaVinci Resolve Color Grading',
  'Hospitality & Culinary Cinema',
  'Wedding Storytelling',
  'Commercial Campaigns',
  'Mumbai & Lonavala',
];

export default function MarqueeBand() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((text, idx) => (
          <span key={`${text}-${idx}`} className="marquee-item">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

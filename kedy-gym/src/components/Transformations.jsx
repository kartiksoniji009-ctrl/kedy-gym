// src/components/Transformations.jsx
import React, { useState } from 'react';
const Transformations = () => {
  const [index, setIndex] = useState(0);
  const members = [{ name: 'Rohit', loss: '18' }, { name: 'Karan', loss: '22' }, { name: 'Aman', loss: '15' }];
  return (
    <section className="py-20 bg-gray-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">REAL PEOPLE, REAL RESULTS</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-6xl mb-4">💪</div>
            <h3 className="text-2xl font-bold">{members[index].name}</h3>
            <p className="text-[#B7E000] text-xl font-bold">-{members[index].loss} KG</p>
            <div className="flex justify-center gap-4 mt-6">
              <button onClick={() => setIndex((index-1+members.length)%members.length)} className="px-4 py-2 bg-gray-200 rounded">◀</button>
              <button onClick={() => setIndex((index+1)%members.length)} className="px-4 py-2 bg-gray-200 rounded">▶</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Transformations;
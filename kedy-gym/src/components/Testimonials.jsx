// src/components/Testimonials.jsx
import React from 'react';
const Testimonials = () => (
  <section className="py-20 bg-gray-100">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-4">WHAT OUR MEMBERS SAY</h2>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-xl">
        <div className="text-[#B7E000] text-2xl mb-4">★★★★★</div>
        <p className="text-gray-600 text-lg mb-6">"Kedy Gym transformed my life! The trainers are incredibly supportive and the community is amazing."</p>
        <h4 className="font-bold">Priya Sharma</h4>
        <p className="text-gray-500">Member since 2023</p>
      </div>
    </div>
  </section>
);
export default Testimonials;
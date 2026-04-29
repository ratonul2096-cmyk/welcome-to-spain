import React from "react";

export default function SpainWebsite() {
  const cities = [
    { name: "Madrid", role: "Capital & Political Center", description: "Madrid is Spain’s capital city and serves as the country’s political, financial, and cultural heart." },
    { name: "Barcelona", role: "Economic & Cultural Hub", description: "Barcelona is famous for its architecture, Mediterranean coastline, and thriving economy." },
    { name: "Valencia", role: "Coastal Innovation City", description: "Valencia blends historic charm with modern architecture and is known for beaches and science museums." },
    { name: "Seville", role: "Historic Southern City", description: "Seville is celebrated for flamenco culture, traditional architecture, and Andalusian heritage." },
    { name: "Málaga", role: "Tourism & Coastal Destination", description: "Málaga attracts visitors with its warm climate, beaches, and vibrant cultural scene." },
    { name: "Bilbao", role: "Northern Economic Hub", description: "Bilbao is known for its modern urban development, industry, and world-famous museums." }
  ];

  const stats = [
    { label: "Capital", value: "Madrid" },
    { label: "Official Language", value: "Spanish" },
    { label: "Population", value: "~49 Million" },
    { label: "Area", value: "505,983 km²" },
    { label: "Currency", value: "Euro (€)" },
    { label: "EU Membership", value: "Since 1986" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-yellow-50 text-slate-800">
      <section className="bg-red-600 text-white p-10 text-center">
        <h1 className="text-4xl font-bold">Spain Website</h1>
      </section>

      <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-4 bg-white rounded-xl shadow">
            <h3 className="font-bold">{s.label}</h3>
            <p>{s.value}</p>
          </div>
        ))}
      </section>

      <section className="p-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        {cities.map((c) => (
          <div key={c.name} className="p-4 bg-white rounded-xl shadow">
            <h2 className="text-xl font-bold">{c.name}</h2>
            <p className="text-sm text-red-500">{c.role}</p>
            <p>{c.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

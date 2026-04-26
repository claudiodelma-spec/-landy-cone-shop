import { useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", category: "Hombre", image: "", desc: "" });

  const addProduct = () => {
    if (!form.name || !form.price) return;
    setProducts([...products, { ...form, id: Date.now() }]);
    setForm({ name: "", price: "", category: "Hombre", image: "", desc: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white">
      {/* HEADER */}
      <header className="p-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Landy Cone</h1>
        <a href="#catalogo" className="bg-white text-black px-4 py-2 rounded-xl">Ver tienda</a>
      </header>

      {/* HERO / CAROUSEL */}
      <section className="p-6">
        <div className="grid md:grid-cols-3 gap-4">
          <img src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd53" className="rounded-2xl h-64 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f" className="rounded-2xl h-64 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d" className="rounded-2xl h-64 w-full object-cover" />
        </div>
      </section>

      {/* FORM ADMIN */}
      <section className="p-6 bg-white text-black rounded-t-3xl">
        <h2 className="text-2xl mb-4 font-bold">Subir Producto</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <input className="border p-2 rounded" placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="border p-2 rounded" placeholder="Precio" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <select className="border p-2 rounded" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Hombre</option>
            <option>Mujer</option>
            <option>Infantil</option>
          </select>
          <input className="border p-2 rounded" placeholder="URL Imagen" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        </div>
        <textarea className="border p-2 w-full mt-3 rounded" placeholder="Descripción" value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
        <button onClick={addProduct} className="mt-3 bg-black text-white px-4 py-2 rounded-xl">Guardar</button>
      </section>

      {/* CATALOGO */}
      <section id="catalogo" className="p-6 bg-gray-100 text-black">
        <h2 className="text-2xl font-bold mb-4">Catálogo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-2xl shadow">
              {p.image && <img src={p.image} className="w-full h-48 object-cover rounded-xl mb-2" />}
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.category}</p>
              <p className="text-xl font-semibold">${p.price}</p>
              <p className="text-sm mb-3">{p.desc}</p>
              <a
                href={`https://wa.me/?text=Hola quiero comprar ${p.name} por $${p.price}`}
                target="_blank"
                className="bg-green-500 text-white px-4 py-2 rounded-xl inline-block w-full text-center"
              >
                Comprar por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-6 text-gray-400">
        © 2026 Landy Cone Shop
      </footer>
    </div>
  );
}

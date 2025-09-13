import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import './App.css';

interface Product {
  id: number;
  name: string;
  description: string;
  quantity: number;
  reorder_point: number;
}

interface Order {
  id: number;
  product_id: number;
  quantity: number;
  order_date: string;
  status: string;
}

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', quantity: 0, reorder_point: 0 });
  const [newOrder, setNewOrder] = useState({ product_id: 0, quantity: 0 });

  // Fetch products
  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    if (!error && data) setProducts(data);
  };

  // Fetch orders
  const fetchOrders = async () => {
    const { data, error } = await supabase.from('orders').select('*');
    if (!error && data) setOrders(data);
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Add product
  const addProduct = async () => {
    if (!newProduct.name) return alert('Product name required');
    const { error } = await supabase.from('products').insert([newProduct]);
    if (error) alert(error.message);
    else {
      setNewProduct({ name: '', description: '', quantity: 0, reorder_point: 0 });
      fetchProducts();
    }
  };

  // Delete product
  const deleteProduct = async (id: number) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) alert(error.message);
    else fetchProducts();
  };

  // Add order
  const addOrder = async () => {
    if (newOrder.product_id === 0 || newOrder.quantity <= 0) return alert('Select product and valid quantity');
    const { error } = await supabase.from('orders').insert([newOrder]);
    if (error) alert(error.message);
    else {
      setNewOrder({ product_id: 0, quantity: 0 });
      fetchOrders();
    }
  };

  // Update order status
  const updateOrderStatus = async (id: number, status: string) => {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) alert(error.message);
    else fetchOrders();
  };

  return (
    <div className="container mx-auto p-4 font-sans">
      <h1 className="text-3xl font-bold mb-6">Smart Inventory Management System (Supabase)</h1>

      {/* Products */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Products</h2>
        <div className="mb-4 flex gap-2 flex-wrap">
          <input
            type="text"
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newProduct.quantity}
            onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
            className="border p-2 rounded w-24"
          />
          <input
            type="number"
            placeholder="Reorder Point"
            value={newProduct.reorder_point}
            onChange={(e) => setNewProduct({ ...newProduct, reorder_point: Number(e.target.value) })}
            className="border p-2 rounded w-24"
          />
          <button onClick={addProduct} className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700">
            Add Product
          </button>
        </div>

        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Quantity</th>
              <th className="border border-gray-300 p-2">Reorder Point</th>
              <th className="border border-gray-300 p-2">Needs Reorder</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className={p.quantity <= p.reorder_point ? 'bg-red-100' : ''}>
                <td className="border border-gray-300 p-2">{p.name}</td>
                <td className="border border-gray-300 p-2">{p.description}</td>
                <td className="border border-gray-300 p-2">{p.quantity}</td>
                <td className="border border-gray-300 p-2">{p.reorder_point}</td>
                <td className="border border-gray-300 p-2">{p.quantity <= p.reorder_point ? 'Yes' : 'No'}</td>
                <td className="border border-gray-300 p-2">
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="bg-red-600 text-white px-2 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Orders */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Orders</h2>
        <div className="mb-4 flex gap-2 flex-wrap items-center">
          <select
            value={newOrder.product_id}
            onChange={(e) => setNewOrder({ ...newOrder, product_id: Number(e.target.value) })}
            className="border p-2 rounded"
          >
            <option value={0}>Select Product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Quantity"
            value={newOrder.quantity}
            onChange={(e) => setNewOrder({ ...newOrder, quantity: Number(e.target.value) })}
            className="border p-2 rounded w-24"
          />
          <button onClick={addOrder} className="bg-green-600 text-white px-4 rounded hover:bg-green-700">
            Create Order
          </button>
        </div>

        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">Order ID</th>
              <th className="border border-gray-300 p-2">Product</th>
              <th className="border border-gray-300 p-2">Quantity</th>
              <th className="border border-gray-300 p-2">Order Date</th>
              <th className="border border-gray-300 p-2">Status</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const product = products.find((p) => p.id === o.product_id);
              return (
                <tr key={o.id}>
                  <td className="border border-gray-300 p-2">{o.id}</td>
                  <td className="border border-gray-300 p-2">{product?.name || 'Unknown'}</td>
                  <td className="border border-gray-300 p-2">{o.quantity}</td>
                  <td className="border border-gray-300 p-2">{new Date(o.order_date).toLocaleString()}</td>
                  <td className="border border-gray-300 p-2">{o.status}</td>
                  <td className="border border-gray-300 p-2 space-x-2">
                    {o.status !== 'COMPLETED' && (
                      <button
                        onClick={() => updateOrderStatus(o.id, 'COMPLETED')}
                        className="bg-blue-600 text-white px-2 rounded hover:bg-blue-700"
                      >
                        Mark Completed
                      </button>
                    )}
                    {o.status !== 'CANCELLED' && (
                      <button
                        onClick={() => updateOrderStatus(o.id, 'CANCELLED')}
                        className="bg-red-600 text-white px-2 rounded hover:bg-red-700"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default App;
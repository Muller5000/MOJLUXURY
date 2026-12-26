import React, { useState, useEffect } from 'react';
import { getSupabase } from '../supabaseClient';
import imageCompression from 'browser-image-compression';
import { Product } from '../types';

export const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders'>('inventory');
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // New Product Form State
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Essentials');
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const supabase = getSupabase();
  const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSCODE || '12345';

  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
      fetchOrders();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASS) setIsAuthenticated(true);
    else alert('Incorrect passcode');
  };

  const fetchOrders = async () => {
    if (!supabase) return;
    setLoadingOrders(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*, bespoke_measurements(*)')
      .order('created_at', { ascending: false });
    if (error) console.error('Error fetching orders:', error);
    else setOrders(data || []);
    setLoadingOrders(false);
  };

  const updateOrderStatus = async (orderRef: string, newStatus: string) => {
    if (!supabase) return;
    const { error: updateError } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('reference', orderRef);
    if (updateError) return alert('Error updating status: ' + updateError.message);

    const logMessages: Record<string, string> = {
      verified: 'Payment verified successfully.',
      tailoring: 'Measurements received. Fabric cutting and tailoring has begun.',
      inspection: 'Garment has entered quality control and finishing inspection.',
      transit: 'Order has been packaged and is out for delivery.',
      delivered: 'Order successfully delivered to customer.',
    };

    await supabase.from('atelier_logs').insert({
      order_reference: orderRef,
      log_text: logMessages[newStatus] || 'Status updated to ' + newStatus,
      log_time: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      category: newStatus === 'transit' || newStatus === 'delivered' ? 'shipping' : 'atelier',
    });

    alert('Order status updated!');
    fetchOrders();
  };

  const fetchProducts = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Error fetching products:', error);
    } else {
      const mapped = (data || []).map((p: any) => ({
        ...p,
        imageUrl: p.image_url,
        badgeColor: p.badge_color,
        isPreOrder: p.is_pre_order,
      })) as Product[];
      setProducts(mapped);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!supabase || !window.confirm('Are you sure you want to delete this product?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) alert('Error deleting: ' + error.message);
    else fetchProducts();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      return alert(
        'Database connection missing. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to Vercel.'
      );
    }
    if (!file || !name || !price) {
      return alert('Please fill required fields and select an image.');
    }

    setIsUploading(true);
    try {
      const options = {
        maxSizeMB: 0.3,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      };
      const compressedFile = await imageCompression(file, options);

      const fileName = `${Date.now()}-${compressedFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, compressedFile);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from('product-images').getPublicUrl(fileName);

      const newProduct = {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name,
        price: parseFloat(price),
        category,
        image_url: publicUrl,
        badge: category === 'Tailoring' ? 'Bespoke Available' : 'New Arrival',
        badge_color: '',
        fabric: 'Premium Selection',
        occasion: category,
        is_pre_order: false,
      };

      const { error: dbError } = await supabase.from('products').insert([newProduct]);
      if (dbError) throw dbError;

      alert('Product added successfully!');
      setName('');
      setPrice('');
      setFile(null);
      fetchProducts();
    } catch (err: any) {
      alert('Error adding product: ' + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm max-w-sm w-full border border-obsidian/10">
          <h2 className="text-2xl font-serif text-obsidian mb-6 text-center">Admin Portal</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <label htmlFor="admin-passcode" className="sr-only">
              Admin passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              placeholder="Enter Passcode"
              className="w-full px-4 py-3 border border-obsidian/15 focus:outline-none focus:border-gold text-sm"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
            />
            <button
              type="submit"
              className="w-full min-h-[46px] bg-obsidian text-ivory text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors cursor-pointer"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-center bg-white p-6 border border-obsidian/10">
          <h1 className="text-2xl md:text-3xl font-serif text-obsidian">Store Dashboard</h1>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '';
            }}
            className="text-xs uppercase tracking-[0.16em] text-muted hover:text-obsidian transition-colors cursor-pointer"
          >
            Return to Store
          </button>
        </div>

        <div className="flex gap-6 border-b border-obsidian/10">
          <button
            type="button"
            onClick={() => setActiveTab('inventory')}
            className={`pb-3 px-1 font-medium text-xs uppercase tracking-[0.18em] cursor-pointer ${
              activeTab === 'inventory'
                ? 'border-b-2 border-obsidian text-obsidian'
                : 'text-muted hover:text-obsidian'
            }`}
          >
            Inventory Management
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-1 font-medium text-xs uppercase tracking-[0.18em] cursor-pointer ${
              activeTab === 'orders'
                ? 'border-b-2 border-obsidian text-obsidian'
                : 'text-muted hover:text-obsidian'
            }`}
          >
            Orders &amp; Sizing
          </button>
        </div>

        {activeTab === 'inventory' ? (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 border border-obsidian/10 md:col-span-1 h-fit">
              <h2 className="text-lg font-serif text-obsidian mb-6">Add New Product</h2>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-muted mb-1">
                    Product Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 border border-obsidian/15 text-sm focus:outline-none focus:border-gold"
                    placeholder="e.g. Silk Wrap Dress"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-muted mb-1">
                    Price (₦)
                  </label>
                  <input
                    required
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2.5 border border-obsidian/15 text-sm focus:outline-none focus:border-gold"
                    placeholder="e.g. 55000"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-muted mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 border border-obsidian/15 text-sm bg-white focus:outline-none focus:border-gold"
                  >
                    <option value="Essentials">Essentials</option>
                    <option value="Evening">Evening &amp; Occasion</option>
                    <option value="Tailoring">Bespoke Tailoring</option>
                    <option value="Denim">Modern Denim</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.16em] font-semibold text-muted mb-1">
                    Product Image
                  </label>
                  <input
                    required
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-muted file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:font-medium file:bg-sand file:text-obsidian hover:file:bg-obsidian hover:file:text-ivory file:transition-colors"
                  />
                  <p className="text-[11px] text-muted mt-2">
                    Images are automatically compressed before upload.
                  </p>
                </div>
                <button
                  disabled={isUploading}
                  type="submit"
                  className="w-full min-h-[46px] bg-obsidian text-ivory text-xs uppercase tracking-[0.18em] font-medium hover:bg-charcoal transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isUploading ? 'Compressing & Uploading...' : 'Add Product'}
                </button>
              </form>
            </div>

            <div className="bg-white p-6 border border-obsidian/10 md:col-span-2">
              <h2 className="text-lg font-serif text-obsidian mb-6">Current Inventory</h2>
              {loading ? (
                <p className="text-sm text-muted">Loading products...</p>
              ) : (
                <div className="space-y-3">
                  {products.length === 0 ? (
                    <p className="text-sm text-muted italic">
                      No Supabase products found. Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured in Vercel.
                    </p>
                  ) : (
                    products.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-3.5 border border-obsidian/10 hover:border-obsidian/25 transition-colors"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="w-14 h-16 object-cover object-top bg-sand shrink-0"
                          />
                          <div className="min-w-0">
                            <h3 className="font-serif text-sm text-obsidian truncate">{p.name}</h3>
                            <div className="flex items-center gap-3 text-xs text-muted mt-0.5">
                              <span>₦{Number(p.price).toLocaleString('en-NG')}</span>
                              <span className="px-2 py-0.5 bg-sand text-obsidian text-[10px] uppercase tracking-wider">
                                {p.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(p.id)}
                          className="text-red-700 hover:text-red-900 text-xs font-medium px-3 py-1.5 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer shrink-0"
                        >
                          Delete
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 border border-obsidian/10">
            <h2 className="text-lg font-serif text-obsidian mb-6">Recent Orders</h2>
            {loadingOrders ? (
              <p className="text-sm text-muted">Loading orders...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-obsidian/10 text-[10px] uppercase tracking-[0.16em] text-muted">
                      <th className="py-3 px-4 font-semibold">Reference</th>
                      <th className="py-3 px-4 font-semibold">Amount</th>
                      <th className="py-3 px-4 font-semibold">Bespoke Specs</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-sm text-muted italic text-center">
                          No orders yet.
                        </td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o.id} className="border-b border-obsidian/5 hover:bg-sand/30">
                          <td className="py-3 px-4 text-xs font-mono font-medium text-obsidian">
                            {o.reference}
                          </td>
                          <td className="py-3 px-4 text-sm text-obsidian">
                            ₦{Number(o.amount).toLocaleString('en-NG')}
                          </td>
                          <td className="py-3 px-4 text-xs text-muted">
                            {o.bespoke_measurements && o.bespoke_measurements.length > 0 ? (
                              <ul className="space-y-1">
                                {o.bespoke_measurements.map((m: any, i: number) => (
                                  <li key={i}>
                                    <strong className="text-obsidian">{m.product_id}:</strong>{' '}
                                    {[
                                      m.bust ? `B:${m.bust}` : '',
                                      m.waist ? `W:${m.waist}` : '',
                                      m.hips ? `H:${m.hips}` : '',
                                      m.length ? `L:${m.length}` : '',
                                    ]
                                      .filter(Boolean)
                                      .join(' ')}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <span className="text-muted/70">Standard</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <select
                              className="text-xs border border-obsidian/20 px-2 py-1.5 bg-white font-medium"
                              value={o.status}
                              onChange={(e) => updateOrderStatus(o.reference, e.target.value)}
                            >
                              <option value="verified">Verified</option>
                              <option value="tailoring">Tailoring</option>
                              <option value="inspection">Inspection</option>
                              <option value="transit">Transit</option>
                              <option value="delivered">Delivered</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-xs text-muted">
                            {new Date(o.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

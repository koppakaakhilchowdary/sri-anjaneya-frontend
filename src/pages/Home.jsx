import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // This runs automatically when the Home page loads
  useEffect(() => {
    const fetchSweets = async () => {
      try {
        const response = await fetch('https://sri-anjaneya-backend.onrender.com/api/products');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setProducts(data); // Save the database items into our React state
      } catch (err) {
        setError("Failed to load sweets. Please make sure the backend server is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSweets();
  }, []);

  return (
    <div className="py-10">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center mb-16 bg-orange-100 rounded-2xl py-12 px-4 shadow-inner">
        <h1 className="text-5xl font-bold text-orange-950 mb-4 text-center">
          Sri Anjaneya Home Foods
        </h1>
        <p className="text-xl text-orange-800 text-center max-w-2xl">
          Authentic South Indian Sweets. Freshly made to order with traditional recipes and pure ingredients.
        </p>
      </div>

      {/* Product Catalog Section */}
      <div>
        <h2 className="text-3xl font-bold text-orange-900 mb-8 border-b-2 border-orange-200 pb-2 inline-block">
          Our Specialities
        </h2>
        
        {/* Loading and Error States */}
        {loading && <p className="text-center text-xl text-orange-600 font-bold">Loading fresh sweets from the kitchen...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {/* CSS Grid for Responsive Layout */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.length === 0 ? (
              <p className="col-span-full text-center text-gray-500 text-lg">No sweets added yet. Head to the admin panel to add some!</p>
            ) : (
              products.map((product) => (
                // Notice we are now using product._id here!
                <ProductCard key={product._id} product={product} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
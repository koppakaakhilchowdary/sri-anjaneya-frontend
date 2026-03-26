import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const ProductCard = ({ product }) => {
  // Pull the addToCart function from our context
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`); // Simple popup feedback for now
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-orange-100 flex flex-col">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-orange-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>
        
        <div className="flex justify-between items-center mt-auto">
          <span className="text-lg font-bold text-green-700">₹{product.price}</span>
          <button 
            onClick={handleAddToCart} // <-- Action added here
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded font-medium transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
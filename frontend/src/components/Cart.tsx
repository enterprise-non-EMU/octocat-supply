import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const { darkMode } = useTheme();

  if (items.length === 0) {
    return (
      <div
        className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 pb-16 px-4 transition-colors duration-300`}
      >
        <div className="max-w-4xl mx-auto">
          <h1
            className={`text-3xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'} mb-8`}
          >
            Shopping Cart
          </h1>
          <div
            className={`flex flex-col items-center justify-center text-center py-20 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-16 w-16 mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
              />
            </svg>
            <p className={`${darkMode ? 'text-light' : 'text-gray-800'} text-lg font-medium`}>
              Your cart is empty
            </p>
            <Link
              to="/products"
              className="mt-4 bg-primary hover:bg-accent text-white px-6 py-2 rounded-lg transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 pb-16 px-4 transition-colors duration-300`}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1
            className={`text-3xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'}`}
          >
            Shopping Cart
          </h1>
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
            aria-label="Clear all items from cart"
          >
            Clear Cart
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item) => {
            const effectivePrice = item.discount
              ? item.price * (1 - item.discount)
              : item.price;

            return (
              <div
                key={item.productId}
                className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'} p-4 flex items-center gap-4 transition-colors duration-300`}
              >
                <img
                  src={`/${item.imgName}`}
                  alt={item.name}
                  className="w-20 h-20 object-contain rounded-md"
                />
                <div className="flex-grow min-w-0">
                  <h3
                    className={`font-semibold ${darkMode ? 'text-light' : 'text-gray-800'} truncate`}
                  >
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {item.discount ? (
                      <>
                        <span className="text-gray-500 line-through text-sm">
                          ${item.price.toFixed(2)}
                        </span>
                        <span className="text-primary font-bold">
                          ${effectivePrice.toFixed(2)}
                        </span>
                      </>
                    ) : (
                      <span className="text-primary font-bold">
                        ${item.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                <div
                  className={`flex items-center space-x-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg p-1`}
                >
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className={`w-8 h-8 flex items-center justify-center ${darkMode ? 'text-light' : 'text-gray-700'} hover:text-primary transition-colors`}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    -
                  </button>
                  <span
                    className={`${darkMode ? 'text-light' : 'text-gray-800'} min-w-[2rem] text-center`}
                    aria-label={`Quantity: ${item.quantity}`}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className={`w-8 h-8 flex items-center justify-center ${darkMode ? 'text-light' : 'text-gray-700'} hover:text-primary transition-colors`}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>

                <div className={`text-right min-w-[5rem] ${darkMode ? 'text-light' : 'text-gray-800'}`}>
                  <span className="font-bold">
                    ${(effectivePrice * item.quantity).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="text-red-500 hover:text-red-700 transition-colors p-1"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-8 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-sm border ${darkMode ? 'border-gray-700' : 'border-gray-200'} p-6 transition-colors duration-300`}
        >
          <div className="flex justify-between items-center">
            <span className={`text-xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'}`}>
              Total
            </span>
            <span className="text-2xl font-bold text-primary">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
          <button
            className="mt-4 w-full bg-primary hover:bg-accent text-white py-3 rounded-lg font-medium transition-colors"
            aria-label="Proceed to checkout"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

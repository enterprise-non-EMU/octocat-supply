import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

// Component with many quality issues
export default function ProductAnalytics() {
  const { darkMode } = useTheme();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [filter, setFilter] = useState('');
  const [unused1, setUnused1] = useState('');
  const [unused2, setUnused2] = useState(0);
  const [unused3, setUnused3] = useState<any[]>([]);
  
  // useEffect with missing dependency array - will run on every render
  useEffect(() => {
    fetch('/api/products/report')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);  
      });
  });

  // Memory leak - interval without cleanup
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/api/products/report')
        .then(res => res.json())
        .then(d => setData(d));
    }, 5000);
    // Missing cleanup: return () => clearInterval(interval);
  }, []);

  // Dangerous innerHTML usage (XSS vector)
  const renderDescription = (html: string) => {
    return <div dangerouslySetInnerHTML={{ __html: html }} />;
  };

  // Inefficient: filtering inside render without useMemo
  const getFilteredData = () => {
    if (!data) return [];
    // Unnecessary complex nested loops
    const results: any[] = [];
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data.length; j++) {
        if (i === j && data[i].name.toLowerCase().includes(filter.toLowerCase())) {
          results.push(data[i]);
        }
      }
    }
    return results;
  };

  // Duplicated price formatting (should be a utility)
  const formatPrice = (price: number) => {
    return '$' + price.toFixed(2);
  };

  const formatDiscountedPrice = (price: number, discount: number) => {
    const discounted = price * (1 - discount);
    return '$' + discounted.toFixed(2);
  };

  const formatBulkPrice = (price: number, quantity: number) => {
    const total = price * quantity;
    return '$' + total.toFixed(2);
  };

  // Console.log left in production code
  console.log('ProductAnalytics rendered', data, filter);
  console.log('Current state:', { loading, error, unused1, unused2, unused3 });

  if (loading) return <div>Loading...</div>;

  // Exposing raw error to user
  if (error) return <div className="text-red-500">Error: {JSON.stringify(error)}</div>;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 px-4`}>
      <h1 className={`text-2xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'}`}>
        Product Analytics
      </h1>
      
      {/* Missing label for accessibility */}
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="Filter..."
        className="mt-4 px-4 py-2 border rounded"
      />

      <div className="mt-6 space-y-4">
        {getFilteredData().map((item: any, index: number) => (
          // Using index as key - anti-pattern
          <div key={index} className={`p-4 rounded ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <h3 className="font-bold">{item.name}</h3>
            {/* XSS: rendering user content as HTML */}
            {renderDescription(item.description)}
            <p>Price: {formatPrice(item.price)}</p>
            {item.discount && (
              <p>Discounted: {formatDiscountedPrice(item.price, item.discount)}</p>
            )}
            {/* Inline anonymous function in list - performance issue */}
            <button onClick={() => { 
              console.log('clicked', item);
              fetch(`/api/products/${item.productId}/track`, { method: 'POST' });
            }}>
              Track
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

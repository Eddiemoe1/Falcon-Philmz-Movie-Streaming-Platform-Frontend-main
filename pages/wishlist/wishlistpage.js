import React, { useState } from 'react';

const WishlistPage = () => {
  const items = [
    { id: 1, name: 'Inception', image: 'https://m.media-amazon.com/images/I/81p+xe8cbnL._SY679_.jpg', price: '$14.99', description: 'A mind-bending thriller by Christopher Nolan.' },
    { id: 2, name: 'The Dark Knight', image: '/images/prisons.jpg', price: '$12.99', description: 'The second part of the Batman trilogy.' },
    { id: 3, name: 'Interstellar', image: '/images/thriller1.jpg', price: '$16.99', description: 'A space epic by Christopher Nolan exploring time and love.' },
    { id: 4, name: 'The Matrix', image: '/images/john.jpg', price: '$9.99', description: 'A revolutionary sci-fi film about simulated reality.' },
  ];

  const [wishlist, setWishlist] = useState(items);

  const handleRemove = (id) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const handlePurchase = (id) => {
    // Add logic for purchasing
    alert(`Item with ID: ${id} purchased.`);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-12">Your Movie Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="text-center text-xl text-gray-600">Your wishlist is empty.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlist.map(item => (
              <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col">
                <img src={item.image} alt={item.name} className="w-full h-64 object-cover object-center" />
                <div className="flex flex-col justify-between p-6 flex-grow">
                  <div>
                    <h2 className="text-xl text-blue-600 font-semibold">{item.name}</h2>
                    <p className="text-sm text-black mt-2">{item.description}</p>
                  </div>
                  <div className="mt-4 text-right">
                    <p className="text-lg text-green-500 font-semibold">{item.price}</p>
                    <div className="mt-4 flex justify-between items-center">
                      <button
                        onClick={() => handlePurchase(item.id)}
                        className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                      >
                        Purchase
                      </button>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="px-4 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;

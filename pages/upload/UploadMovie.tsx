import { useState, useEffect } from 'react';
import Header from '../../components/header/Header';

const UploadMoviePage = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [poster, setPoster] = useState<File | null>(null);
  const [category, setCategory] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [convertedPrice, setConvertedPrice] = useState('');
  const [currencies, setCurrencies] = useState<string[]>([]);

  // Fetch available currencies
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/USD`);
        const data = await response.json();
        setCurrencies(Object.keys(data.rates));
      } catch (error) {
        console.error('Error fetching currencies:', error);
        alert('Failed to load currencies. Please try again later.');
      }
    };

    fetchCurrencies();
  }, []);

  // Convert price to USD
  const handlePriceConversion = async () => {
    if (!price || !currency) return;
    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${currency}`);
      const data = await response.json();
      const conversionRate = data.rates.USD;
      const priceInUSD = (parseFloat(price) * conversionRate).toFixed(2);
      setConvertedPrice(priceInUSD);
    } catch (error) {
      console.error('Error fetching conversion rates:', error);
      alert('Failed to convert the price. Please try again.');
    }
  };

  const handleUpload = async () => {
    if (!title || !description || !convertedPrice || !poster || !category) {
      alert('All fields are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', convertedPrice); // Use the converted price
    formData.append('poster', poster);
    formData.append('category', category);

    try {
      const response = await fetch('/api/upload-movie', {
        method: 'POST',
        body: formData,
      });
      if (response.ok) {
        alert('Movie uploaded successfully');
      } else {
        alert('Failed to upload movie');
      }
    } catch (error) {
      console.error('Error uploading movie:', error);
      alert('An error occurred while uploading the movie');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg">
        <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">Upload Your Movie</h1>
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Movie Title</label>
            <input
              type="text"
              className="w-full text-black border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600"
              placeholder="Enter the movie title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              className="w-full text-black border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600"
              placeholder="Provide a brief description of the movie"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              className="w-full border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600 text-black"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select a category</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Horror">Horror</option>
              <option value="Romance">Romance</option>
              <option value="Sci-Fi">Sci-Fi</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input
              type="number"
              className="w-full text-black border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600"
              placeholder="Enter the price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              onBlur={handlePriceConversion}
            />
            <label className="block text-sm font-medium text-gray-700 mt-2">Currency</label>
            <select
              className="w-full border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600 text-black"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              onBlur={handlePriceConversion}
            >
              <option value="">Select currency</option>
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
            {convertedPrice && (
              <p className="mt-2 text-sm text-gray-600">
                Converted Price in USD: <span className="font-bold">${convertedPrice}</span>
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Movie Poster</label>
            <input
              type="file"
              className="w-full border border-blue-600 p-3 rounded-lg mt-1 focus:ring-blue-600 focus:border-blue-600"
              onChange={(e) => setPoster(e.target.files ? e.target.files[0] : null)}
            />
          </div>
          <button
            type="button"
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
            onClick={handleUpload}
          >
            Upload Movie
          </button>
        </form>
      </main>
    </div>
  );
};

export default UploadMoviePage;

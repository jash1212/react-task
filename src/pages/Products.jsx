import { useEffect, useState } from "react";
import Navbar from "../components/NAvbar";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);

  const limit = 12;

  const fetchProducts = async (pageNumber = 0) => {
    try {
      pageNumber === 0 ? setLoading(true) : setLoadingMore(true);

      const res = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${pageNumber * limit}`
      );

      const data = await res.json();

      setProducts((prev) =>
        pageNumber === 0
          ? data.products
          : [...prev, ...data.products]
      );
    } catch (err) {
      setError("Failed to load products.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchProducts(0);
  }, []);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 100 >=
        document.documentElement.offsetHeight
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch when page changes
  useEffect(() => {
    if (page > 0) {
      fetchProducts(page);
    }
  }, [page]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar timeLeft="" />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-semibold mb-2">
            Explore Products
          </h2>
          <p className="text-gray-500 text-sm">
            Browse and add items to your cart.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-pulse text-gray-500">
              Loading products...
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-md text-center">
            {error}
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="transition transform hover:-translate-y-1 hover:shadow-md"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Loading More */}
            {loadingMore && (
              <div className="text-center py-8 text-gray-500 animate-pulse">
                Loading more products...
              </div>
            )}

            {/* Empty Search State */}
            {!loading && filteredProducts.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                No products found.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Products;
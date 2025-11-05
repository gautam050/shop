import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  setSearch,
  setCategory,
  setPriceRange,
  applyFilters,
} from "../features/productsSlice";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

const HomePage = () => {
  const dispatch = useDispatch();
  const { filteredItems, items, status } = useSelector((s) => s.products);
  const [page, setPage] = useState(1);
  const [search, setSearchValue] = useState("");
  const perPage = 6;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(search));
      dispatch(applyFilters());
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );
  const maxPrice = useMemo(
    () => Math.ceil(Math.max(...items.map((i) => i.price), 1000)),
    [items]
  );

  const visible = filteredItems.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filteredItems.length / perPage);

  return (
    <div>
      <h2>Shop Smart</h2>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search products..."
        className="search-input"
      />
      <FilterBar
        categories={categories}
        maxPrice={maxPrice}
        onCategory={(c) => {
          dispatch(setCategory(c));
          dispatch(applyFilters());
          setPage(1);
        }}
        onPrice={(r) => {
          dispatch(setPriceRange(r));
          dispatch(applyFilters());
          setPage(1);
        }}
      />
      {status === "loading" && <p>Loading...</p>}
      <div className="product-grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <Pagination current={page} total={totalPages} onChange={setPage} />
    </div>
  );
};

export default HomePage;

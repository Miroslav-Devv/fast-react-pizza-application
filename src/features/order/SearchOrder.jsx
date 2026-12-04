import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = query.trim();
    if (!id) return;

    navigate(`/order/${encodeURIComponent(id)}`);

    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="w-28 rounded-full bg-yellow-100 px-4 py-2 text-xs duration-300 placeholder:text-stone-900 focus:ring focus:ring-yellow-900/50 focus:outline-none sm:w-64 sm:focus:w-72"
        placeholder="Search order #"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
      />
    </form>
  );
}

export default SearchOrder;

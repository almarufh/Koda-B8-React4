import { useUsers } from "./lib/useUsers";
import { ContactList } from "./components/ContactList";

export default function App() {
  const { 
    data, 
    search, 
    setSearch, 
    filter, 
    setFilter, 
    handleSearch, 
    loading 
  } = useUsers();

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <nav className="flex w-full items-center mb-10 text-center">
        <h1 className="w-full text-3xl font-extrabold text-gray-900 bg-white shadow-sm border border-gray-100 transition-shadow p-4">Contact List</h1>
      </nav>

      <div className="mx-auto w-full mb-10 flex gap-2">
        <input
          type="text"
          placeholder="Search name..."
          className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-600"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            if (e.target.value === "") setFilter("");
          }}
        />
        <button 
          onClick={handleSearch}
          disabled={search.trim().length < 3} 
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:bg-gray-300 transition-colors"
        >
          Search
        </button>
      </div>

      <ContactList users={data} filter={filter} />
    </div>
  );
}
import { useState, useEffect } from "react";

/**
 * @typedef {Object} User
 * @property {string} name
 * @property {string} email
 */

/**
 * @typedef {Object} UseUsersReturn
 * @property {User[]} data
 * @property {string} search
 * @property {React.Dispatch<React.SetStateAction<string>>} setSearch
 * @property {string} filter
 * @property {React.Dispatch<React.SetStateAction<string>>} setFilter 
 * @property {() => void} handleSearch
 * @property {boolean} loading
 */

/**
 * @returns {UseUsersReturn} Data, loading, search state, dan setter
 */
export function useUsers() {
  const url = 'https://jsonplaceholder.typicode.com/users';
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchAllUsers(url) {
    try {
      const res = await fetch(url);
      const users = await res.json();
      setData(users.map(u => ({ name: u.name, email: u.email })));
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllUsers(url);
  }, []);

  const handleSearch = () => setFilter(search);

  return { 
    data, 
    search, 
    setSearch, 
    filter, 
    setFilter, 
    handleSearch, 
    loading 
  };
}
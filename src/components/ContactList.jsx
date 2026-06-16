/**
 * @typedef {Object} Contact
 * @property {string} name
 * @property {string} email
 */

/**
 * @typedef {Object} ContactListProps
 * @property {Contact[]} users
 * @property {string} filter
 */

/**
 * @param {ContactListProps} props
 * @returns {JSX.Element}
 */
export function ContactList({ users, filter }) {
  const filteredData = filter
    ? users.filter(u => u.name.toLowerCase().includes(filter.toLowerCase()))
    : users;

  if (filteredData.length === 0) return <p className="text-center text-gray-500">Data tidak ditemukan.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {filteredData.map((user, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 transition-shadow">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
              {user.name.charAt(0)}
            </div>
            <h3 className="font-semibold text-gray-800">{user.name}</h3>
          </div>
          <p className="text-sm text-gray-500 truncate">{user.email}</p>
        </div>
      ))}
    </div>
  );
}
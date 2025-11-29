import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [searchText, setSearchText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchText.trim()) {
      onSearch(searchText)
    }
  }

  const handleChange = (e) => {
    setSearchText(e.target.value)
  }

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={searchText}
          onChange={handleChange}
          placeholder="Search Images..."
          className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
        >
          Buscar
        </button>
      </form>
    </div>
  )
}

export default SearchBar

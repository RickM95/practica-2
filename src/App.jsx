import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import CategoryButtons from './components/CategoryButtons'
import PhotoCard from './components/PhotoCard'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('Mountain')

  const searchPhotos = async (term) => {
    setLoading(true)
    setSearchTerm(term)

    const photos = []
    
    for (let i = 0; i < 24; i++) {
      const randomId = Math.floor(Math.random() * 1000) + 1
      photos.push({
        id: `${term}-${i}-${randomId}`,
        url: `https://picsum.photos/400/300?random=${randomId}`,
        title: `${term} - Foto ${i + 1}`
      })
    }
    
    setTimeout(() => {
      setPhotos(photos)
      setLoading(false)
    }, 800)
  }

  useEffect(() => {
    searchPhotos('Mountain')
  }, [])

  const handleSearch = (term) => {
    searchPhotos(term)
  }

  const handleCategoryClick = (category) => {
    searchPhotos(category)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-2">SnapShot</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} />

        <CategoryButtons onCategoryClick={handleCategoryClick} />

        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            Resultados para: <span className="text-blue-600">{searchTerm}</span>
          </h2>
        </div>

        {loading && <LoadingSpinner />}

        {!loading && photos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        )}

        {!loading && photos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">Images not found. Try another search.</p>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p> 2025 SnapShot. All rights reserved. ReM</p>
        </div>
      </footer>
    </div>
  )
}

export default App

import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import CategoryButtons from './components/CategoryButtons'
import PhotoCard from './components/PhotoCard'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  // Estado para guardar las fotos
  const [photos, setPhotos] = useState([])
  // Estado para saber si esta cargando
  const [loading, setLoading] = useState(false)
  // Estado para el termino de busqueda
  const [searchTerm, setSearchTerm] = useState('Mountain')

  // IMPORTANTE: Pon tu API key de Flickr aqui
  const API_KEY = 'TU_API_KEY_AQUI'

  // Funcion para buscar fotos
  const searchPhotos = async (term) => {
    setLoading(true)
    setSearchTerm(term)

    try {
      const url = `https://api.flickr.com/services/rest/?method=flickr.photos.search&api_key=${API_KEY}&tags=${term}&per_page=24&format=json&nojsoncallback=1`
      
      const response = await fetch(url)
      const data = await response.json()
      
      if (data.photos && data.photos.photo) {
        setPhotos(data.photos.photo)
      }
    } catch (error) {
      console.log('Error buscando fotos:', error)
    }
    
    setLoading(false)
  }

  // Buscar fotos cuando carga la app
  useEffect(() => {
    searchPhotos('Mountain')
  }, [])

  // Funcion para manejar busqueda personalizada
  const handleSearch = (term) => {
    searchPhotos(term)
  }

  // Funcion para manejar click en categoria
  const handleCategoryClick = (category) => {
    searchPhotos(category)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-2">Galería de Fotos</h1>
          <p className="text-center text-blue-100">Busca y explora imágenes increíbles</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <SearchBar onSearch={handleSearch} />

        {/* Category Buttons */}
        <CategoryButtons onCategoryClick={handleCategoryClick} />

        {/* Current Search Term */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            Resultados para: <span className="text-blue-600">{searchTerm}</span>
          </h2>
        </div>

        {/* Loading Spinner */}
        {loading && <LoadingSpinner />}

        {/* Photos Grid */}
        {!loading && photos.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo) => (
              <PhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        )}

        {/* No Results Message */}
        {!loading && photos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No se encontraron fotos. Intenta otra búsqueda.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>Galería de Fotos - Powered by Flickr API</p>
        </div>
      </footer>
    </div>
  )
}

export default App

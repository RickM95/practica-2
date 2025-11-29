function PhotoCard({ photo }) {
  return (
    <div className="photo-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img
        src={photo.url}
        alt={photo.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-3">
        <p className="text-sm text-gray-700 truncate">{photo.title}</p>
      </div>
    </div>
  )
}

export default PhotoCard

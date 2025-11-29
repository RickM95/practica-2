function CategoryButtons({ onCategoryClick }) {
  const categories = ['Mountain', 'Beaches', 'Birds', 'Food']

  const handleClick = (category) => {
    onCategoryClick(category)
  }

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleClick(category)}
          className="px-6 py-2 bg-gray-700 text-white font-medium rounded-full hover:bg-gray-800 transition-colors"
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryButtons

function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="spinner">
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    </div>
  )
}

export default LoadingSpinner

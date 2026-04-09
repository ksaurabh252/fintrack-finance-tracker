// Loading spinner component
// Used when fetching data from API

const Loading = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        {/* Spinner */}
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        {/* Loading text */}
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;

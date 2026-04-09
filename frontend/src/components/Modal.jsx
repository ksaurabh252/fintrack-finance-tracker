// Reusable modal component for forms and confirmations
// Used for Add Record, Edit Record, Delete confirmation

const Modal = ({ isOpen, onClose, title, children }) => {
  // Don't render if modal is not open
  if (!isOpen) return null;

  return (
    // Backdrop - dark overlay
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {/* Modal container */}
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        {/* Modal header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

          {/* Close button */}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <span className="text-2xl cursor-pointer">&times;</span>
          </button>
        </div>

        {/* Modal body - children content */}
        <div className="px-6 py-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;

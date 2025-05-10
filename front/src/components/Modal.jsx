import React, { useEffect } from 'react';

const Modal = ({ isOpen, onClose, title, message, type = 'info', confirmAction, confirmText, cancelText }) => {
  // Close modal on ESC key press
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    // Prevent body scrolling when modal is open
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Determine button color based on type
  const buttonColor = type === 'success' 
    ? 'bg-green-600 hover:bg-green-700' 
    : type === 'error' 
      ? 'bg-red-600 hover:bg-red-700' 
      : type === 'warning'
        ? 'bg-yellow-600 hover:bg-yellow-700'
        : 'bg-indigo-600 hover:bg-indigo-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto overflow-hidden">
        <div className="px-6 py-4">
          <div className="text-lg font-medium text-gray-900 mb-2">{title}</div>
          <p className="text-gray-700">{message}</p>
        </div>
        <div className="px-6 py-3 bg-gray-50 flex justify-end space-x-3">
          {confirmAction && (
            <button
              className={`px-4 py-2 text-white rounded-md ${buttonColor} text-sm font-medium`}
              onClick={() => {
                onClose();
                confirmAction();
              }}
            >
              {confirmText || 'Confirmer'}
            </button>
          )}
          <button
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 text-sm font-medium"
            onClick={onClose}
          >
            {cancelText || 'Fermer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal; 
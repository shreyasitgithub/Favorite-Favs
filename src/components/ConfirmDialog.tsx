interface ConfirmDialogProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <p className="text-gray-800 mb-4">{message}</p>
        <div className="flex justify-end space-x-3">
          <button onClick={onCancel} className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400">
            Cancel
          </button>
          <button onClick={onConfirm} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

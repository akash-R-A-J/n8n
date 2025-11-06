export const CancelButton = ({ handleCancel }: { handleCancel(): void }) => {
  return (
    <button
      type="button"
      className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded-lg"
      onClick={handleCancel}
    >
      Cancel
    </button>
  );
};

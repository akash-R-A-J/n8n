export const SubmitButton = ({ label }: { label: string }) => {
  return (
    <button
      type="submit"
      className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-lg"
    >
      {label}
    </button>
  );
};

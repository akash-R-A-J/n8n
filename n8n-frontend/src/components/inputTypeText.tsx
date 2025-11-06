export interface TextTypeInput {
  label: string;
  type: string;
}

export const InputTypeText = ({ label, type = "text" }: TextTypeInput) => {
  return (
    <div>
      <input
        type={type}
        name={label}
        placeholder={label}
        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
      />
    </div>
  );
};

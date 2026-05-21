export const Select = ({ children, props }) => {
  return (
    <select
      className="border-gray-200 border-2 border-solid rounded-lg p-2 w-full"
      {...props}
    >
      {children}
    </select>
  );
};

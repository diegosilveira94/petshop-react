export const Button = ({ children, props }) => {
  return (
    <button
      className="bg-[#4E2096] text-white text-base font-medium px-4 py-2 rounded-lg mt-4"
      {...props}
    >
      {children}
    </button>
  );
};

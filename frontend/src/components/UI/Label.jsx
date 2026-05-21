export const Label = ({ children, props }) => {
  return (
    <label className="font-medium mt-4" {...props}>
      {children}
    </label>
  );
};

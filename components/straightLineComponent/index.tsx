function StraightLine({ height = 1 }: { readonly height?: number }) {
  return (
    <div
      className="w-full bg-gray-300"
      style={{ height }}
    />
  );
}

export default StraightLine;

type insideContent = {
  children: React.ReactNode;
  bg?: string;
};

export default function Card({ children, bg = "bg-gray-100" }: insideContent) {
  return (
    <>
      <div className={`${bg} p-6 rounded-lg shadow-md`}>{children}</div>
    </>
  );
}

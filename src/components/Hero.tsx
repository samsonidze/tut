type HeroProps = {
  title: string;
  subText?: string;
};

let defaultText = "";

export default function Hero({
  title,
  subText = "Find the React job that fits your skills and needs",
}: HeroProps) {
  return (
    <>
      <section className="bg-indigo-700 py-20 mb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
              {title}
            </h1>
            <p className="my-4 text-xl text-white">{subText}</p>
          </div>
        </div>
      </section>
    </>
  );
}

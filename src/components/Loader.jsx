export default function Loader() {

  const cards = Array(8).fill(0);

  return (

    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      {cards.map((_, index) => (

        <div
          key={index}
          className="border rounded-lg p-4 animate-pulse"
        >

          <div className="h-40 bg-gray-300 rounded"></div>

          <div className="h-4 bg-gray-300 mt-4 rounded"></div>

          <div className="h-4 bg-gray-300 mt-2 w-2/3 rounded"></div>

          <div className="h-8 bg-gray-300 mt-4 rounded"></div>

        </div>

      ))}

    </div>

  );

}
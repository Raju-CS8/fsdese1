import { useEffect, useState } from "react";
import axios from "axios";
import BreedList from "./components/BreedList";

function App() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://dogapi.dog/api/v2/breeds")
      .then((res) => {
        setBreeds(res.data.data);  // API returns { data: [...] }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching breeds:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="text-center text-xl mt-10">Loading breeds...</h2>;
  }

return (
  <div className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-50 to-green-100 p-8">
    <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
      🐾 Dog Breed Explorer
    </h1>
    <BreedList breeds={breeds} />
  </div>
);

}

export default App;

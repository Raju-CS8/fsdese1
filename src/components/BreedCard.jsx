function BreedCard({ breed }) {
  const {
    name,
    description,
    life,
    male_weight,
    female_weight,
    hypoallergenic
  } = breed;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-transform hover:scale-105 duration-300">
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">{name}</h2>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {description || "No description available."}
      </p>
      
      <div className="space-y-2 text-gray-700 text-sm">
        <p><span className="font-medium">🕒 Lifespan:</span> {life?.min} - {life?.max} years</p>
        <p><span className="font-medium">♂ Male Weight:</span> {male_weight?.min} - {male_weight?.max} kg</p>
        <p><span className="font-medium">♀ Female Weight:</span> {female_weight?.min} - {female_weight?.max} kg</p>
        <p>
          <span className="font-medium">🌿 Hypoallergenic:</span>{" "}
          <span className={hypoallergenic ? "text-green-600 font-semibold" : "text-red-500 font-semibold"}>
            {hypoallergenic ? "Yes ✅" : "No ❌"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default BreedCard;

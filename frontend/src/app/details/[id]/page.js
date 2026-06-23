import Link from 'next/link';


async function getRecipe(id) {
  try {
    const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch recipe');
    }

    return await res.json();
  } catch (error) {
    console.error('Error fetching recipe:', error);
    return null;
  }
}

export default async function RecipeDetailsPage({ params }) {
  const resolvedParams = await params;
  const recipe = await getRecipe(resolvedParams.id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-10 text-white">
        <Link
          href="/"
          className="block mb-6 text-lg font-medium hover:underline"
        >
          ← Back to Recipes
        </Link>
        <div className="bg-white text-gray-800 rounded-xl max-w-2xl mx-auto p-10 shadow-2xl text-center">
          <h1 className="text-2xl font-bold mb-3">Recipe not found</h1>
          <p>The recipe you&apos;re looking for doesn&apos;t exist.</p>
        </div>
      </div>

    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-10">
      {/* Back button */}
      <Link
        href="/"
        className="text-white text-lg font-medium inline-block mb-6 hover:underline"
      >
        ← Back to Recipes
      </Link>

      <div className="bg-white rounded-xl shadow-2xl max-w-4xl mx-auto p-10">
        {/* Image */}
        <img
          src={recipe.image}
          alt={recipe.name}
          width={800}
          height={400}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />

        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            {recipe.name}
          </h1>
          <div className="flex items-center gap-2 text-gray-700">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-semibold">{recipe.rating}</span>
            <span className="text-gray-500 text-base">
              ({recipe.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Meta Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-gray-50 p-6 rounded-lg mb-8">
          <div className="text-gray-800 text-base">
            <strong>Cuisine:</strong> {recipe.cuisine}
          </div>
          <div className="text-gray-800 text-base">
            <strong>Difficulty:</strong> {recipe.difficulty}
          </div>
          <div className="text-gray-800 text-base">
            <strong>Prep Time:</strong> {recipe.prepTimeMinutes} min
          </div>
          <div className="text-gray-800 text-base">
            <strong>Cook Time:</strong> {recipe.cookTimeMinutes} min
          </div>
          <div className="text-gray-800 text-base">
            <strong>Servings:</strong> {recipe.servings}
          </div>
          <div className="text-gray-800 text-base">
            <strong>Calories:</strong> {recipe.caloriesPerServing} per serving
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-3 mb-8">
          {recipe.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ingredients Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b-2 border-indigo-500 pb-1">
            Ingredients
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="text-base leading-relaxed">
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b-2 border-indigo-500 pb-1">
            Instructions
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-gray-700">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="text-base leading-relaxed pl-2">
                {instruction}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>

  );
}

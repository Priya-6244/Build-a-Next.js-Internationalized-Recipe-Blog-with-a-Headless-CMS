
import Image from 'next/image';
import Link from 'next/link';

export default function RecipeCard({ recipe, locale }) {
  return (
    <div data-testid="recipe-card">
      <Link href={`/recipes/${recipe.slug}`}>
        <Image src={recipe.image} alt={recipe.title[locale]} width={300} height={200} />
        <h3>{recipe.title[locale]}</h3>
      </Link>
    </div>
  );
}

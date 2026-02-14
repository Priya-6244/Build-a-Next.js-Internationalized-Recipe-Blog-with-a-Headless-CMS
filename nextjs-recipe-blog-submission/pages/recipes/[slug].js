
import { getAllRecipes, getRecipeBySlug } from '../../lib/cms';
import Image from 'next/image';

export default function RecipePage({ recipe }) {
  if(!recipe) return <div>Not found</div>;

  return (
    <div>
      <h1 data-testid="recipe-title">{recipe.title.en}</h1>
      <Image src={recipe.image} alt={recipe.title.en} width={400} height={300} />
      <div data-testid="recipe-ingredients">{recipe.ingredients}</div>
      <div data-testid="recipe-instructions">{recipe.instructions}</div>

      <a
        data-testid="social-share-twitter"
        href={`https://twitter.com/intent/tweet?url=http://localhost:3000/recipes/${recipe.slug}&text=${recipe.title.en}`}
      >
        Share Twitter
      </a>
    </div>
  );
}

export async function getStaticPaths() {
  const recipes = await getAllRecipes();
  return {
    paths: recipes.map(r => ({ params: { slug: r.slug } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const recipe = await getRecipeBySlug(params.slug);
  if(!recipe) return { notFound: true };
  return { props: { recipe } };
}


import { getFeaturedRecipes } from '../lib/cms';
import RecipeCard from '../components/RecipeCard';
import LanguageSwitcher from '../components/LanguageSwitcher';

export default function Home({ recipes }) {
  return (
    <div>
      <LanguageSwitcher />
      <div data-testid="featured-recipes">
        {recipes.map(r => <RecipeCard key={r.slug} recipe={r} locale="en" />)}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const recipes = await getFeaturedRecipes();
  return { props: { recipes } };
}


import { useState } from 'react';
import { getAllRecipes } from '../../lib/cms';
import RecipeCard from '../../components/RecipeCard';

export default function Recipes({ recipes }) {
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("");

  const filtered = recipes.filter(r =>
    r.slug.includes(search) &&
    (category ? r.category === category : true)
  );

  return (
    <div>
      <input data-testid="search-input" onChange={e=>setSearch(e.target.value)} />
      <select data-testid="category-filter" onChange={e=>setCategory(e.target.value)}>
        <option value="">All</option>
        <option value="Spanish">Spanish</option>
      </select>

      {filtered.map(r => <RecipeCard key={r.slug} recipe={r} locale="en" />)}
    </div>
  );
}

export async function getStaticProps() {
  const recipes = await getAllRecipes();
  return { props: { recipes } };
}

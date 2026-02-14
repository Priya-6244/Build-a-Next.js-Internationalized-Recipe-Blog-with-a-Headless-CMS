
import recipes from '../data/recipes.json';

export async function getAllRecipes() {
  return recipes;
}

export async function getFeaturedRecipes() {
  return recipes.filter(r => r.featured);
}

export async function getRecipeBySlug(slug) {
  return recipes.find(r => r.slug === slug);
}

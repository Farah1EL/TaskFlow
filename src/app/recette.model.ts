export interface Recette {
  id: number;
  name: string;
  cuisine: string;
  image: string;
  prepTimeMinutes: number;
  rating: number;
}

// L'API renvoie un objet qui contient le tableau "recipes"
export interface RecettesResponse {
  recipes: Recette[];
}
import IngredientList from './IngredientList.jsx'

export default function RecipeCard({ name, category, time, image, ingredients, veg }) {
  return <article className="card"><div className="image-wrap"><img src={image} alt={name} loading="lazy" /><span className="diet">{veg ? '● Veg' : '● Non-veg'}</span></div><div className="card-body"><div className="meta"><span>{category}</span><span className="time">◷ &nbsp;{time} min</span></div><h3>{name}</h3><div className="divider" /><p className="ingredient-label">WHAT YOU’LL NEED</p><IngredientList ingredients={ingredients} /></div></article>
}

export default function IngredientList({ ingredients }) {
  const visibleIngredients = ingredients.slice(0, 4)
  const remaining = ingredients.length - visibleIngredients.length
  return <><ul className="ingredients">{visibleIngredients.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>{remaining > 0 && <p className="more">+ {remaining} more ingredient{remaining === 1 ? '' : 's'}</p>}</>
}

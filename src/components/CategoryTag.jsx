const categoryStyles = {
  astronomy: 'bg-cat-astronomy/15 text-cat-astronomy border-cat-astronomy/40',
  literature: 'bg-cat-literature/15 text-cat-literature border-cat-literature/40',
  coding: 'bg-cat-coding/15 text-cat-coding border-cat-coding/40',
  cultural: 'bg-cat-cultural/15 text-cat-cultural border-cat-cultural/40',
  music: 'bg-cat-music/15 text-cat-music border-cat-music/40',
  sports: 'bg-cat-sports/15 text-cat-sports border-cat-sports/40',
}

export default function CategoryTag({ category }) {
  const style = categoryStyles[category] || 'bg-muted/15 text-muted border-muted/40'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-mono uppercase tracking-wide ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {category}
    </span>
  )
}

interface TagsProps {
  tags?: Array<string>
}

export function Tags({ tags }: TagsProps) {
  if (!tags || tags.length === 0) return null

  return (
    <ul className="tags">
      {[...new Set(tags)].map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
    </ul>
  )
}

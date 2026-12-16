export function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="사용 기술">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

export function DetailList({ items }: { items: string[] }) {
  return (
    <ul className="detail-list">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

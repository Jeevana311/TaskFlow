interface Props { category: string }

const map: Record<string, string> = {
  INTERNSHIP: 'bg-teal-100 text-teal-700',
  COLLEGE:    'bg-sky-100 text-sky-700',
  PLACEMENT:  'bg-indigo-100 text-indigo-700',
  PERSONAL:   'bg-orange-100 text-orange-700',
  OTHER:      'bg-gray-100 text-gray-600',
}

export default function CategoryBadge({ category }: Props) {
  const cls = map[category] ?? 'bg-gray-100 text-gray-600'
  const label = category.charAt(0) + category.slice(1).toLowerCase()
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-600 ${cls}`}>
      {label}
    </span>
  )
}

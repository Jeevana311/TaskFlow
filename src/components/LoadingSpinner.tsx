interface Props { text?: string }

export default function LoadingSpinner({ text = 'Loading...' }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="w-10 h-10 border-3 border-gray-200 border-t-teal-500 rounded-full animate-spin" />
      <p className="text-gray-500 text-sm font-500">{text}</p>
    </div>
  )
}

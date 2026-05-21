interface ToastProps {
  message: string
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2 animate-slideUpIn">
      <div className="rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white shadow-lg">✓ {message}</div>
    </div>
  )
}


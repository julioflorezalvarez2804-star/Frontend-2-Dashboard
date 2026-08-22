const colorClasses = {
  indigo: 'border-l-indigo-500 text-indigo-600',
  emerald: 'border-l-emerald-500 text-emerald-600',
  amber: 'border-l-amber-500 text-amber-600',
}

function StatCard({ title, total, color = 'indigo' }) {
  return (
    <div className={`bg-white rounded-lg shadow p-5 flex flex-col gap-1 border border-gray-100 border-l-4 ${colorClasses[color]}`}>
      <span className="text-sm font-medium text-gray-500">{title}</span>
      <span className="text-3xl font-bold text-gray-800">{total}</span>
    </div>
  )
}

export default StatCard
import React from 'react'
import clsx from 'clsx'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: React.ElementType
  trend?: { value: number; label: string }
  color?: 'green' | 'blue' | 'purple' | 'orange' | 'red' | 'gold'
  className?: string
}

const colorMap = {
  green: { icon: 'bg-green-100 text-endiama-green', border: 'border-l-endiama-green' },
  blue: { icon: 'bg-blue-100 text-blue-600', border: 'border-l-blue-500' },
  purple: { icon: 'bg-purple-100 text-purple-600', border: 'border-l-purple-500' },
  orange: { icon: 'bg-orange-100 text-orange-600', border: 'border-l-orange-500' },
  red: { icon: 'bg-red-100 text-red-600', border: 'border-l-red-500' },
  gold: { icon: 'bg-yellow-100 text-yellow-700', border: 'border-l-yellow-500' },
}

export default function StatCard({
  title, value, subtitle, icon: Icon, trend, color = 'green', className
}: StatCardProps) {
  const colors = colorMap[color]

  return (
    <div className={clsx(
      'bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-l-4 hover:shadow-md transition-shadow',
      colors.border,
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
          {trend && (
            <div className={clsx(
              'flex items-center gap-1 mt-2 text-xs font-semibold',
              trend.value >= 0 ? 'text-green-600' : 'text-red-500'
            )}>
              <span>{trend.value >= 0 ? '▲' : '▼'} {Math.abs(trend.value)}%</span>
              <span className="font-normal text-gray-400">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={clsx('p-3 rounded-xl', colors.icon)}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  )
}

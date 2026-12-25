import type { ConditionKey } from './weatherTypes'

type ConditionStyle = {
  emoji: string
  label: string
  from: string
  to: string
}

export const conditionStyles: Record<ConditionKey, ConditionStyle> = {
  clear: { emoji: '☀️', label: 'Clear', from: '#ea580c', to: '#b45309' },
  clouds: { emoji: '☁️', label: 'Clouds', from: '#475569', to: '#1e40af' },
  rain: { emoji: '🌧️', label: 'Rain', from: '#1e3a8a', to: '#0f172a' },
  mist: { emoji: '🌫️', label: 'Mist', from: '#6b7280', to: '#374151' },
  snow: { emoji: '❄️', label: 'Snow', from: '#0369a1', to: '#155e75' },
  other: { emoji: '🌤️', label: 'Weather', from: '#0f766e', to: '#164e63' },
}

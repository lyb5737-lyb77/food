import type { CookStep, AddedItem } from '../types'
import { formatAmount } from './time'

const itemList = (items: AddedItem[]): string => {
  if (items.length === 0) return ''
  return items.map((i) => `${i.name} ${formatAmount(i.amount, i.unit)}`).join(', ')
}

export const generateInstruction = (step: CookStep, initialItems: AddedItem[]): string => {
  const list = itemList(initialItems)
  const min  = step.plannedDurationSec > 0 ? Math.round(step.plannedDurationSec / 60) : 0
  const timeStr = min > 0 ? ` ${min}분간` : ''

  switch (step.method) {
    case 'boil':
      return step.waterMl
        ? `냄비에 물 ${step.waterMl}ml를 붓고${list ? ' ' + list + '을 넣은 뒤' : ''} 센 불로${timeStr} 끓여주세요.`
        : `${list ? list + '과 함께' : ''} 끓여주세요.`
    case 'steam':
      return `${list ? list + '을 ' : ''}찜기에 올려${timeStr} 쪄주세요.`
    case 'simmer':
      return step.waterMl
        ? `냄비에 물 ${step.waterMl}ml를 붓고${list ? ' ' + list + '을 넣어' : ''}${timeStr} 삶아주세요.`
        : `${list ? list + '을' : '재료를'} 삶아주세요.`
    case 'stirfry':
      return `달군 팬에 ${list ? list + '을 넣고 ' : ''}볶아주세요.`
    case 'deepfry':
      return `기름을 달궈${list ? ' ' + list + '을 넣고' : ''}${timeStr} 튀겨주세요.`
    case 'grill':
      return `${list ? list + '을 ' : ''}직화 또는 팬에${timeStr} 구워주세요.`
    case 'mix':
      return `${list ? list + '을 ' : '모든 재료를 '}양념에 넣고 잘 버무려주세요.`
    case 'marinate':
      return `${list ? list + '을 ' : '재료를 '}양념에 넣고${timeStr} 재워두세요.`
    default:
      return `${list ? list + '을 ' : ''}조리해주세요.`
  }
}

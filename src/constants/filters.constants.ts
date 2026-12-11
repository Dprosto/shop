import { SIZES } from './products.constants'

export const CATEGORIES = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans']
export const FILTER_SIZES = ['XX-Small', 'X-Small', ...SIZES, 'XX-Large', '3X-Large', '4X-Large']
export const FILTER_COLORS = {
  Green: '#00c12b', Red: '#f50606', Yellow: '#f5dd06', Orange: '#f57906',
  Cyan: '#06caf5', Blue: '#063af5', Purple: '#7d06f5', Pink: '#f506a4',
  White: '#fff', Black: '#000',
}
export const MAX_PRICE = 300
export const PAGE_SIZE = 9

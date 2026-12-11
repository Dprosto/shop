import type { IProduct } from '../types/product.types'

export const PRODUCTS: IProduct[] = [
  { id: 'gradient', name: 'Gradient Graphic T-shirt', price: 145, rating: 3.5, category: 'T-shirts', style: 'Casual', color: 'White' },
  { id: 'tipping', name: 'Polo with Tipping Details', price: 180, rating: 4.5, category: 'T-shirts', style: 'Casual', color: 'Pink' },
  { id: 'striped', name: 'Black Striped T-shirt', price: 120, oldPrice: 150, rating: 5, category: 'T-shirts', style: 'Casual', color: 'Black' },
  { id: 'jeans', name: 'Skinny Fit Jeans', price: 240, oldPrice: 260, rating: 3.5, category: 'Jeans', style: 'Casual', color: 'Blue' },
  { id: 'checkered', name: 'Checkered Shirt', price: 180, rating: 4.5, category: 'Shirts', style: 'Casual', color: 'Red' },
  { id: 'sleeve', name: 'Sleeve Striped T-shirt', price: 130, oldPrice: 160, rating: 4.5, category: 'T-shirts', style: 'Casual', color: 'Orange' },
  { id: 'vertical', name: 'Vertical Striped Shirt', price: 212, oldPrice: 232, rating: 5, category: 'Shirts', style: 'Casual', color: 'Green' },
  { id: 'courage', name: 'Courage Graphic T-shirt', price: 145, rating: 4, category: 'T-shirts', style: 'Casual', color: 'Orange' },
  { id: 'bermuda', name: 'Loose Fit Bermuda Shorts', price: 80, rating: 3, category: 'Shorts', style: 'Casual', color: 'Blue' },
  { id: 'tshirt', name: 'T-shirt with Tape Details', price: 120, rating: 4.5, category: 'T-shirts', style: 'Gym', color: 'Black' },
  { id: 'faded', name: 'Faded Skinny Jeans', price: 210, rating: 4.5, category: 'Jeans', style: 'Party', color: 'Black' },
  { id: 'oneLife', name: 'One Life Graphic T-shirt', price: 260, oldPrice: 300, rating: 4.5, category: 'T-shirts', style: 'Party', color: 'Olive' },
  { id: 'contrast', name: 'Polo with Contrast Trims', price: 212, oldPrice: 242, rating: 4, category: 'Shirts', style: 'Formal', color: 'Blue' },
]

export const NEW_ARRIVALS = ['tshirt', 'jeans', 'checkered', 'sleeve']
export const TOP_SELLING = ['vertical', 'courage', 'bermuda', 'faded']
export const RELATED_PRODUCTS = ['contrast', 'gradient', 'tipping', 'striped']
export const SIZES = ['Small', 'Medium', 'Large', 'X-Large']
export const STYLES = ['Casual', 'Formal', 'Party', 'Gym']

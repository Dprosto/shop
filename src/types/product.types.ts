export interface IProduct {
  id: string
  name: string
  price: number
  oldPrice?: number
  rating: number
  category: string
  style: string
  color: string
}

export interface ICartItem {
  productId: string
  color: string
  size: string
  quantity: number
}

export interface IReview {
  name: string
  text: string
  rating: number
  date?: string
}

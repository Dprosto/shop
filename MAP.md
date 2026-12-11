# map.md

SHOP.CO target architecture. Code rules: `AGENTS.md`. Paths are planned; verify
existing files before implementation.

## Design

Figma: `UsNdd4Uu2mwHHVam45TaoP`, page "Page 1".

| Page            | Route          | Desktop 1440px | Mobile 390px |
| --------------- | -------------- | -------------- | ------------ |
| Home            | `/`            | `1:4472`       | `1:4275`     |
| Category        | `/shop`        | `1:3363`       | `1:3148`     |
| Product         | `/product/:id` | `1:3942`       | `1:3711`     |
| Cart            | `/cart`        | `1:2962`       | `1:2791`     |
| Filters overlay | `/shop`        | —              | `1:4798`     |

- Content: max width 1240px, centered, min 16px side gutters.
- Mobile-first; desktop from `lg`. One responsive implementation.
- Category: 3 desktop / 2 mobile columns, sidebar / overlay filters.

## Structure

```text
src/
  main.tsx
  App.tsx
  pages/
    HomePage/
      Hero/
      BrandsStrip/
      NewArrivals/
      TopSelling/
      BrowseByStyle/
      HappyCustomers/
    CategoryPage/
      FiltersSidebar/
      FiltersOverlay/
      FiltersContent/
      PriceRange/
      ProductGrid/
    ProductPage/
      ProductGallery/
      ProductInfo/
      Tabs/
      ReviewsSection/
      RelatedProducts/
    CartPage/
      CartItemList/
        CartItem/
      OrderSummary/
  components/
    layout/
      RootLayout/
      AnnouncementBar/
      Header/
      Breadcrumbs/
      Newsletter/
      Footer/
    ui/
      Button/
      Badge/
      SectionTitle/
      Pagination/
    product/
      ProductCard/
      StarRating/
      PriceBlock/
      ReviewCard/
      ColorPicker/
      SizePicker/
      QuantityStepper/
  constants/
  utils/
  hooks/
  types/
  assets/
```

Folders contain `Name.tsx`, optional `useName.ts` and `Name.css`. Local hooks
stay with their owner; shared hooks go in `hooks/`.

## Composition

- `App`: routing and approved state providers.
- `RootLayout`: AnnouncementBar > Header > Page > Newsletter > Footer.
- Breadcrumbs: all pages except Home.

### Pages

- Home: Hero > BrandsStrip > NewArrivals > TopSelling > BrowseByStyle >
  HappyCustomers.
- Category: Breadcrumbs > title/sort/count > Filters > ProductGrid > Pagination.
  Nine products per full page (proposed).
- Product: Breadcrumbs > ProductGallery + ProductInfo > Tabs > active tab
  content > RelatedProducts.
- Cart: Breadcrumbs > CartItemList + OrderSummary.

Sidebar and overlay share `FiltersContent`: categories, price, colors, sizes,
dress styles, Apply.

## Reuse

- ProductCard: Home, Category, RelatedProducts.
- StarRating, PriceBlock: product cards/details; ratings in reviews.
- ReviewCard: reviews and compatible testimonials.
- ColorPicker, SizePicker: filters and product details.
- QuantityStepper: product details and cart.
- UI components: shared across pages.

## State ownership

| State                               | Owner                    |
| ----------------------------------- | ------------------------ |
| Cart, quantities, applied promo     | Shared application state |
| Applied filters, sort, search, page | Category URL (planned)   |
| Draft filters, overlay              | CategoryPage             |
| Selected variant, quantity          | ProductInfo              |
| Gallery image                       | ProductGallery           |
| Active tab                          | ProductPage              |
| Review sort/count                   | ReviewsSection           |
| Other local interactions            | Owning component         |

Cart identity: product ID + color + size. Counts and totals are derived.
Filter/sort/search changes reset page.

## Data

Shared mock products until an API is defined.

- `constants/<name>.constants.ts`: navLinks, footerColumns, paymentBadges,
  products, reviews, testimonials, dressStyles, sizes, colors, categories,
  cartItems (seed only).
- `types/<name>.types.ts`: IProduct, IReview, ICartItem, ITestimonial, TSize,
  TColor, TDressStyle.
- `utils/<function>.ts`: formatPrice, getDiscountPercent, getOldPrice
  (optional), calculateSubtotal, calculateDiscount, calculateTotal,
  getPageNumbers.
- `assets/`: Figma images, icons, logos.

## Dependencies

App -> pages/layout -> shared components -> hooks/utils/constants/types/assets.
Product components may use UI components, not vice versa. Shared code never
imports pages. Non-UI modules never import UI.

## Open points

- Router, shared cart state and persistence.
- UI/comment language and Figma asset export.
- Page size: 9 cards vs. Figma's 1–10 count.
- API, checkout, account, subscriptions and review submission.
- Promo, discount and delivery rules.

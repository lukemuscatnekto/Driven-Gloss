import { GALLERY_ITEMS, type CompareItem } from './gallery'

export const visibleGalleryItems = GALLERY_ITEMS.filter(
  (item): item is CompareItem => item.type === 'compare' && !item.placeholder,
)

useWhatsApp/* eslint-disable @typescript-eslint/no-explicit-any */
export const useCart = () => {
  const cart = useState<any[]>('cart', () => [])

  // const add = (product) => {
  //   const item = cart.value.find(i => i.id === product.id)
  //   item ? item.qty++ : cart.value.push({ ...product, qty: 1 })
  // }

  const total = computed(() =>
    cart.value.reduce((s, i) => s + i.price * i.qty, 0)
  )

  return { cart, add, total }
}

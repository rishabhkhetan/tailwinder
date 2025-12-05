// export async function fetchOrders() {
// const res = await fetch('/orders.json')
// if (!res.ok) throw new Error('Failed to fetch')
// const data = await res.json()
// return data
// }

// export async function patchOrderStatus(orderId, newStatus) {

// await new Promise((r) => setTimeout(r, 700))

// const res = await fetch('/orders.json')
// if (!res.ok) throw new Error('Failed to reach server')
// const data = await res.json()
// const order = data.find((o) => o.id === orderId)
// if (!order) throw new Error('Order not found')


// if (order.status !== 'PENDING') {

// throw new Error('Order cannot be updated (not in PENDING state)')
// }

// if (newStatus === 'REJECTED' && order.id === 'ORD-1002') {
// throw new Error('Server rejected the operation due to internal rule')
// }


// return { ...order, status: newStatus }
// }

export async function fetchOrders() {
  const res = await fetch("/orders.json");
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
}

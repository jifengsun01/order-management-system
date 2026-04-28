import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getOrder, createOrder, updateOrder } from '../api/ordersApi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered']

const emptyItem = () => ({ productName: '', quantity: 1, unitPrice: '' })

export default function OrderFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [customerName, setCustomerName] = useState('')
  const [status, setStatus] = useState('Pending')
  const [items, setItems] = useState([emptyItem()])
  const [loading, setLoading] = useState(isEdit)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!isEdit) return
    getOrder(id)
      .then(order => {
        setCustomerName(order.customerName)
        setStatus(order.status)
        setItems(
          order.items.length > 0
            ? order.items.map(i => ({
                productName: i.productName,
                quantity: i.quantity,
                unitPrice: i.unitPrice,
              }))
            : [emptyItem()]
        )
      })
      .catch(() => setError('Failed to load order.'))
      .finally(() => setLoading(false))
  }, [id, isEdit])

  const updateItem = (index, field, value) => {
    setItems(prev =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    )
  }

  const addItem = () => setItems(prev => [...prev, emptyItem()])

  const removeItem = index =>
    setItems(prev => prev.filter((_, i) => i !== index))

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const totalAmount = items.reduce(
      (sum, item) => sum + Number(item.quantity) * Number(item.unitPrice),
      0
    )

    try {
      if (isEdit) {
        await updateOrder(id, { customerName, status })
      } else {
        await createOrder({
          customerName,
          totalAmount,
          items: items.map(i => ({
            productName: i.productName,
            quantity: Number(i.quantity),
            unitPrice: Number(i.unitPrice),
          })),
        })
      }
      navigate('/')
    } catch {
      setError('Failed to save order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p className="p-6 text-muted-foreground">Loading…</p>

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">
        {isEdit ? 'Edit Order' : 'New Order'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                placeholder="Enter customer name"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {!isEdit && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Order Items</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={addItem}>
                Add Item
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="grid grid-cols-[1fr_80px_100px_36px] gap-2 items-end">
                  <div className="space-y-1.5">
                    {index === 0 && <Label>Product Name</Label>}
                    <Input
                      value={item.productName}
                      onChange={e => updateItem(index, 'productName', e.target.value)}
                      placeholder="Product name"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    {index === 0 && <Label>Qty</Label>}
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={e => updateItem(index, 'quantity', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    {index === 0 && <Label>Unit Price</Label>}
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={e => updateItem(index, 'unitPrice', e.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:text-destructive"
                    disabled={items.length === 1}
                    onClick={() => removeItem(index)}
                  >
                    ✕
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="flex gap-3 justify-end">
          <Button type="button" variant="outline" onClick={() => navigate('/')}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Order'}
          </Button>
        </div>
      </form>
    </div>
  )
}

"use client"

import * as React from "react"
import { ResponsiveModal, useResponsiveModal } from "@/components/ui/responsive-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Info } from "lucide-react"

// Example 1: Add Item Modal (Kitchen, Wardrobe, etc.)
export function AddItemModal() {
  const { open, setOpen, openModal } = useResponsiveModal()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Item added")
    setOpen(false)
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={setOpen}
      title="Add New Item"
      description="Add a new item to your inventory"
      trigger={
        <Button onClick={openModal}>
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Item name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="vegetables">Vegetables</SelectItem>
              <SelectItem value="fruits">Fruits</SelectItem>
              <SelectItem value="dairy">Dairy</SelectItem>
              <SelectItem value="meat">Meat</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity</Label>
          <Input id="quantity" type="number" placeholder="1" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expiry">Expiry Date</Label>
          <Input id="expiry" type="date" />
        </div>
        <Button type="submit" className="w-full">
          Add Item
        </Button>
      </form>
    </ResponsiveModal>
  )
}

// Example 2: Edit Item Modal
export function EditItemModal({ item }: { item?: any }) {
  const { open, setOpen, openModal } = useResponsiveModal()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Item updated")
    setOpen(false)
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={setOpen}
      title="Edit Item"
      description="Update item details"
      trigger={
        <Button variant="outline" size="sm" onClick={openModal}>
          <Edit className="h-4 w-4" />
        </Button>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="edit-name">Name</Label>
          <Input
            id="edit-name"
            defaultValue={item?.name || ""}
            placeholder="Item name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="edit-quantity">Quantity</Label>
          <Input
            id="edit-quantity"
            type="number"
            defaultValue={item?.quantity || 1}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="edit-notes">Notes</Label>
          <Textarea
            id="edit-notes"
            placeholder="Additional notes"
            defaultValue={item?.notes || ""}
          />
        </div>
        <Button type="submit" className="w-full">
          Update Item
        </Button>
      </form>
    </ResponsiveModal>
  )
}

// Example 3: Delete Confirmation Modal
export function DeleteConfirmationModal({ itemName, onConfirm }: { itemName: string; onConfirm: () => void }) {
  const { open, setOpen, openModal } = useResponsiveModal()

  const handleDelete = () => {
    onConfirm()
    setOpen(false)
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={setOpen}
      title="Delete Item"
      description={`Are you sure you want to delete "${itemName}"? This action cannot be undone.`}
      showCancel={false}
      trigger={
        <Button variant="destructive" size="sm" onClick={openModal}>
          <Trash2 className="h-4 w-4" />
        </Button>
      }
    >
      <div className="flex flex-col space-y-4">
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </ResponsiveModal>
  )
}

// Example 4: Info/Details Modal
export function ItemDetailsModal({ item }: { item?: any }) {
  const { open, setOpen, openModal } = useResponsiveModal()

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={setOpen}
      title="Item Details"
      description="View complete item information"
      showCancel={false}
      trigger={
        <Button variant="ghost" size="sm" onClick={openModal}>
          <Info className="h-4 w-4" />
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium">Name</Label>
            <p className="text-sm text-muted-foreground">{item?.name || "N/A"}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Category</Label>
            <p className="text-sm text-muted-foreground">{item?.category || "N/A"}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Quantity</Label>
            <p className="text-sm text-muted-foreground">{item?.quantity || "N/A"}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Expiry Date</Label>
            <p className="text-sm text-muted-foreground">{item?.expiry || "N/A"}</p>
          </div>
        </div>
        {item?.notes && (
          <div>
            <Label className="text-sm font-medium">Notes</Label>
            <p className="text-sm text-muted-foreground">{item.notes}</p>
          </div>
        )}
        <Button onClick={() => setOpen(false)} className="w-full">
          Close
        </Button>
      </div>
    </ResponsiveModal>
  )
}

// Example 5: Modal without trigger (controlled externally)
export function CreateTaskModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Task created")
    onOpenChange(false)
  }

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={onOpenChange}
      title="Create New Task"
      description="Add a new task to your list"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="task-title">Title</Label>
          <Input id="task-title" placeholder="Task title" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="task-description">Description</Label>
          <Textarea id="task-description" placeholder="Task description" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="task-priority">Priority</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="task-due">Due Date</Label>
          <Input id="task-due" type="date" />
        </div>
        <Button type="submit" className="w-full">
          Create Task
        </Button>
      </form>
    </ResponsiveModal>
  )
}

// Demo component showcasing all examples
export function ResponsiveModalExamples() {
  const [taskModalOpen, setTaskModalOpen] = React.useState(false)

  const mockItem = {
    name: "Organic Milk",
    category: "Dairy",
    quantity: 2,
    expiry: "2024-12-25",
    notes: "Low-fat, organic from local farm"
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Responsive Modal Examples</h2>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold mb-2">Add Item Modal</h3>
          <AddItemModal />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Edit Item Modal</h3>
          <EditItemModal item={mockItem} />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Delete Confirmation</h3>
          <DeleteConfirmationModal
            itemName={mockItem.name}
            onConfirm={() => console.log("Item deleted")}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Item Details</h3>
          <ItemDetailsModal item={mockItem} />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">External Control</h3>
          <Button onClick={() => setTaskModalOpen(true)}>
            Open Task Modal
          </Button>
          <CreateTaskModal
            open={taskModalOpen}
            onOpenChange={setTaskModalOpen}
          />
        </div>
      </div>
    </div>
  )
}
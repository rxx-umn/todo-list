"use client"

import type React from "react"

// Todo form component - add your todo form here
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface TodoFormProps {
  initialValues?: {
    title: string
    description: string
    dueDate?: string
    createdAt?: string
    editedAt?: string
  }
  onSubmit: (values: {
    title: string
    description: string
    dueDate?: string
    editedAt?: string
  }) => void
  isSubmitting?: boolean
}

export function TodoForm({ initialValues, onSubmit, isSubmitting }: TodoFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    onSubmit({
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      dueDate: formData.get("dueDate") as string,
      editedAt: initialValues ? new Date().toISOString() : undefined, // Only set editedAt if editing existing todo
    })
  }

  const formatDateForInput = (dateString?: string) => {
    if (!dateString) return ""
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return ""
      return date.toISOString().slice(0, 16) // Format for datetime-local input
    } catch {
      return ""
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" placeholder="Enter todo title" defaultValue={initialValues?.title} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          placeholder="Enter todo description"
          defaultValue={initialValues?.description}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          name="dueDate"
          type="datetime-local"
          defaultValue={formatDateForInput(initialValues?.dueDate)}
        />
      </div>
      {initialValues?.createdAt && (
        <div className="space-y-2">
          <Label className="text-sm text-gray-500">Created At</Label>
          <p className="text-sm text-gray-600">{new Date(initialValues.createdAt).toLocaleString()}</p>
        </div>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Processing..." : "Submit"}
      </Button>
    </form>
  )
}

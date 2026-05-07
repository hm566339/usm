import React, { useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { MainLayout } from '../../layouts/MainLayout'
import { DataTable } from '../../components/tables/DataTable'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { facultyData } from '../../data/dummyData'

export function Faculty() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedFaculty, setSelectedFaculty] = useState(null)
  const [faculty, setFaculty] = useState(facultyData)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    qualification: '',
  })

  const handleAddFaculty = () => {
    setSelectedFaculty(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      qualification: '',
    })
    setIsModalOpen(true)
  }

  const handleEditFaculty = (f) => {
    setSelectedFaculty(f)
    setFormData({
      name: f.name,
      email: f.email,
      phone: f.phone,
      department: f.department,
      qualification: f.qualification,
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedFaculty) {
      setFaculty(faculty.map(f =>
        f.id === selectedFaculty.id ? { ...f, ...formData } : f
      ))
    } else {
      const newFaculty = {
        id: `FAC${String(faculty.length + 1).padStart(3, '0')}`,
        ...formData,
        status: 'Active'
      }
      setFaculty([...faculty, newFaculty])
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure?')) {
      setFaculty(faculty.filter(f => f.id !== id))
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Faculty Management</h1>
            <p className="text-muted-foreground mt-1">Manage faculty members</p>
          </div>
          <Button onClick={handleAddFaculty} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Add Faculty
          </Button>
        </div>

        <DataTable
          title={`All Faculty (${faculty.length})`}
          data={faculty}
          searchableColumns={['name', 'email', 'department', 'id']}
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Name' },
            { key: 'email', label: 'Email' },
            { key: 'department', label: 'Department' },
            { key: 'qualification', label: 'Qualification' },
            { key: 'status', label: 'Status' },
          ]}
          actions={(f) => (
            <div className="flex gap-2">
              <button
                onClick={() => handleEditFaculty(f)}
                className="p-1 rounded-lg text-blue-500 hover:bg-blue-500/10"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(f.id)}
                className="p-1 rounded-lg text-red-500 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        />

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedFaculty ? 'Edit Faculty' : 'Add Faculty'}
          size="md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter name"
                required
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter phone"
                required
              />
            </div>

            <div>
              <Label htmlFor="department">Department</Label>
              <select
                id="department"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full h-10 rounded-lg border border-border bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Business Administration">Business Administration</option>
                <option value="Engineering">Engineering</option>
              </select>
            </div>

            <div>
              <Label htmlFor="qualification">Qualification</Label>
              <select
                id="qualification"
                value={formData.qualification}
                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                className="w-full h-10 rounded-lg border border-border bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              >
                <option value="">Select Qualification</option>
                <option value="PhD">PhD</option>
                <option value="Masters">Masters</option>
                <option value="MBA">MBA</option>
                <option value="Bachelor">Bachelor</option>
              </select>
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {selectedFaculty ? 'Update' : 'Add'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </MainLayout>
  )
}

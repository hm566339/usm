import React, { useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { MainLayout } from '../../layouts/MainLayout'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { Label } from '../../components/ui/Label'
import { courseData } from '../../data/dummyData'

export function Courses() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courses, setCourses] = useState(courseData)
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    credits: '',
    instructor: '',
  })

  const handleAddCourse = () => {
    setSelectedCourse(null)
    setFormData({
      name: '',
      code: '',
      credits: '',
      instructor: '',
    })
    setIsModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (selectedCourse) {
      setCourses(courses.map(c =>
        c.id === selectedCourse.id ? { ...c, ...formData } : c
      ))
    } else {
      const newCourse = {
        id: formData.code,
        ...formData,
        students: 0,
        status: 'Active'
      }
      setCourses([...courses, newCourse])
    }
    setIsModalOpen(false)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure?')) {
      setCourses(courses.filter(c => c.id !== id))
    }
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Course Management</h1>
            <p className="text-muted-foreground mt-1">Manage all courses</p>
          </div>
          <Button onClick={handleAddCourse} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Add Course
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <Card key={course.id}>
              <CardHeader>
                <CardTitle className="text-lg">{course.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Course Code</p>
                  <p className="text-sm font-medium">{course.code}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Credits</p>
                    <p className="text-sm font-medium">{course.credits}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Students</p>
                    <p className="text-sm font-medium">{course.students}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Instructor</p>
                  <p className="text-sm font-medium">{course.instructor}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedCourse(course)
                      setFormData({
                        name: course.name,
                        code: course.code,
                        credits: course.credits,
                        instructor: course.instructor,
                      })
                      setIsModalOpen(true)
                    }}
                    className="p-1 rounded-lg text-blue-500 hover:bg-blue-500/10"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(course.id)}
                    className="p-1 rounded-lg text-red-500 hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedCourse ? 'Edit Course' : 'Add Course'}
          size="md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Course Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter course name"
                required
              />
            </div>

            <div>
              <Label htmlFor="code">Course Code</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g., CS101"
                required
              />
            </div>

            <div>
              <Label htmlFor="credits">Credits</Label>
              <Input
                id="credits"
                type="number"
                value={formData.credits}
                onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                placeholder="e.g., 3"
                required
              />
            </div>

            <div>
              <Label htmlFor="instructor">Instructor</Label>
              <Input
                id="instructor"
                value={formData.instructor}
                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                placeholder="Enter instructor name"
                required
              />
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {selectedCourse ? 'Update' : 'Add'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </MainLayout>
  )
}

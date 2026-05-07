import React from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { DataTable } from '../../components/tables/DataTable'
import { Button } from '../../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { examData } from '../../data/dummyData'

export function Exams() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Examination Management</h1>
            <p className="text-muted-foreground mt-1">Manage exams and results</p>
          </div>
          <Button size="lg">
            Schedule Exam
          </Button>
        </div>

        <DataTable
          title={`Exam Schedule (${examData.length})`}
          data={examData}
          searchableColumns={['title', 'course']}
          columns={[
            { key: 'title', label: 'Exam Title' },
            { key: 'course', label: 'Course' },
            { key: 'date', label: 'Date' },
            { key: 'time', label: 'Time' },
            { key: 'room', label: 'Room' },
            { key: 'totalStudents', label: 'Students' },
          ]}
        />
      </div>
    </MainLayout>
  )
}

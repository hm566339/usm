import React, { useState } from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { DataTable } from '../../components/tables/DataTable'
import { Button } from '../../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'
import { attendanceData } from '../../data/dummyData'

export function Attendance() {
  const [attendance, setAttendance] = useState(attendanceData)

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendance Management</h1>
            <p className="text-muted-foreground mt-1">Track student attendance</p>
          </div>
          <Button size="lg">
            Mark Attendance
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Present Today</p>
                <p className="text-3xl font-bold text-green-500 mt-2">
                  {attendance.filter(a => a.status === 'Present').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Absent Today</p>
                <p className="text-3xl font-bold text-red-500 mt-2">
                  {attendance.filter(a => a.status === 'Absent').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Late Today</p>
                <p className="text-3xl font-bold text-yellow-500 mt-2">
                  {attendance.filter(a => a.status === 'Late').length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <DataTable
          title={`Attendance Records (${attendance.length})`}
          data={attendance}
          searchableColumns={['studentName', 'courseCode']}
          columns={[
            { key: 'studentName', label: 'Student Name' },
            { key: 'courseCode', label: 'Course' },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status' },
          ]}
        />
      </div>
    </MainLayout>
  )
}

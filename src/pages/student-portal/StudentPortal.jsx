import React from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { studentPortalData } from '../../data/dummyData'

export function StudentPortal() {
  const { profile, attendanceChart, courses } = studentPortalData

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome, {profile.name}!</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Current Semester</p>
              <p className="text-3xl font-bold mt-2">{profile.semester}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Enrolled Courses</p>
              <p className="text-3xl font-bold mt-2">{courses.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Attendance</p>
              <p className="text-3xl font-bold text-green-500 mt-2">{profile.attendance}%</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Fee Status</p>
              <p className="text-3xl font-bold text-green-500 mt-2">{profile.feeStatus}</p>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trend</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip />
                <Line type="monotone" dataKey="percentage" stroke="#4f46e5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Courses */}
        <div>
          <h2 className="text-xl font-bold mb-4">My Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map(course => (
              <Card key={course.code}>
                <CardContent className="pt-6">
                  <p className="text-xs text-muted-foreground">{course.code}</p>
                  <h3 className="font-semibold text-foreground mt-1">{course.name}</h3>
                  <p className="text-sm text-muted-foreground mt-2">Instructor: {course.instructor}</p>
                  <p className="text-sm text-muted-foreground">Credits: {course.credits}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

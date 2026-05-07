import React, { useState } from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { BookOpen, Users, Calendar, FileText, Clock } from 'lucide-react'
import { facultyPortalData } from '../../data/dummyData'

export function FacultyPortal() {
  const [activeSection, setActiveSection] = useState("overview");
  const { profile, courses, announcements, events, scheduleRows } = facultyPortalData

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Faculty Portal</h1>
            <p className="text-muted-foreground mt-2">Welcome, {profile.name}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-muted-foreground">{profile.department}</p>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Courses</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {courses.length}
                  </p>
                </div>
                <BookOpen className="text-primary" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold text-foreground mt-1">
                    {courses.reduce((sum, c) => sum + c.students, 0)}
                  </p>
                </div>
                <Users className="text-green-500" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Grades</p>
                  <p className="text-2xl font-bold text-foreground mt-1">12</p>
                </div>
                <FileText className="text-purple-500" size={32} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Hours This Week</p>
                  <p className="text-2xl font-bold text-foreground mt-1">9</p>
                </div>
                <Clock className="text-orange-500" size={32} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border">
          {[
            { id: "overview", label: "Overview" },
            { id: "courses", label: "My Courses" },
            { id: "grades", label: "Grades" },
            { id: "schedule", label: "Schedule" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`px-4 py-3 font-medium border-b-2 transition ${
                activeSection === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Section */}
        {activeSection === "overview" && (
          <Card>
            <CardHeader>
              <CardTitle>Quick Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-medium text-foreground mb-3">Recent Announcements</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {announcements.map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-medium text-foreground mb-3">Upcoming Events</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {events.map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Courses Section */}
        {activeSection === "courses" && (
          <div className="space-y-4">
            {courses.map((course) => (
              <Card key={course.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{course.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        <Calendar className="inline mr-2" size={16} />
                        {course.schedule}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        <Users className="inline mr-2" size={16} />
                        {course.students} students enrolled
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      View Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Grades Section */}
        {activeSection === "grades" && (
          <Card>
            <CardHeader>
              <CardTitle>Grade Submission</CardTitle>
              <CardDescription>Submit and manage student grades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <FileText className="mx-auto text-muted-foreground mb-4" size={48} />
                <p className="text-muted-foreground">No pending grade submissions</p>
                <Button variant="default" className="mt-4">
                  Submit Grades
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Schedule Section */}
        {activeSection === "schedule" && (
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-4 font-medium text-foreground">Time</th>
                      <th className="text-left py-2 px-4 font-medium text-foreground">Monday</th>
                      <th className="text-left py-2 px-4 font-medium text-foreground">Tuesday</th>
                      <th className="text-left py-2 px-4 font-medium text-foreground">Wednesday</th>
                    <th className="text-left py-2 px-4 font-medium">Thursday</th>
                    <th className="text-left py-2 px-4 font-medium">Friday</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleRows.map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-200 dark:border-slate-700">
                      <td className="py-2 px-4">{row.time}</td>
                      <td className={row.mon ? 'py-2 px-4 bg-blue-100 dark:bg-blue-900 rounded' : 'py-2 px-4'}>{row.mon}</td>
                      <td className={row.tue ? 'py-2 px-4 bg-blue-100 dark:bg-blue-900 rounded' : 'py-2 px-4'}>{row.tue}</td>
                      <td className={row.wed ? 'py-2 px-4 bg-blue-100 dark:bg-blue-900 rounded' : 'py-2 px-4'}>{row.wed}</td>
                      <td className={row.thu ? 'py-2 px-4 bg-blue-100 dark:bg-blue-900 rounded' : 'py-2 px-4'}>{row.thu}</td>
                      <td className={row.fri ? 'py-2 px-4 bg-blue-100 dark:bg-blue-900 rounded' : 'py-2 px-4'}>{row.fri}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
      </div>
    </MainLayout>
  )
}

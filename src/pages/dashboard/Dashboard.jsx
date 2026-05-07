import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Users, BookOpen, DollarSign, TrendingUp } from 'lucide-react'
import { MainLayout } from '../../layouts/MainLayout'
import { StatsCard } from '../../components/cards/StatsCard'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card'
import { DataTable } from '../../components/tables/DataTable'
import { dashboardStats, recentActivities, chartData } from '../../data/dummyData'

const COLORS = ['#4f46e5', '#06b6d4', '#f59e0b', '#ef4444']

export function Dashboard() {
  const statsWithIcons = dashboardStats.map(stat => ({
    ...stat,
    icon: stat.icon === 'Users' ? Users : stat.icon === 'BookOpen' ? BookOpen : DollarSign
  }))

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back! Here&apos;s what&apos;s happening.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsWithIcons.map((stat, idx) => (
            <StatsCard
              key={idx}
              {...stat}
            />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Line Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Student Growth</CardTitle>
              <CardDescription>6-month trend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                  <YAxis stroke="var(--color-muted-foreground)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'var(--color-background)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
              <CardDescription>Student breakdown</CardDescription>
            </CardHeader>
            <CardContent flex justify-center>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'CS', value: 400 },
                      { name: 'Business', value: 300 },
                      { name: 'Engineering', value: 350 },
                      { name: 'Others', value: 280 }
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <DataTable
          title="Recent Activities"
          data={recentActivities}
          columns={[
            { key: 'action', label: 'Action' },
            { key: 'user', label: 'User' },
            { key: 'time', label: 'Time' },
            {
              key: 'type',
              label: 'Type',
              render: (row) => (
                <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                  {row.type.charAt(0).toUpperCase() + row.type.slice(1)}
                </span>
              )
            }
          ]}
        />
      </div>
    </MainLayout>
  )
}

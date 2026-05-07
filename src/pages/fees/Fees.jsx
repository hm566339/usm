import React from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { DataTable } from '../../components/tables/DataTable'
import { Card, CardContent } from '../../components/ui/Card'
import { feeData } from '../../data/dummyData'

export function Fees() {
  const totalFees = feeData.reduce((sum, f) => sum + f.totalFee, 0)
  const totalPaid = feeData.reduce((sum, f) => sum + f.paid, 0)
  const totalBalance = feeData.reduce((sum, f) => sum + f.balance, 0)
  const pendingCount = feeData.filter(f => f.status !== 'Paid').length

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Fee Management</h1>
          <p className="text-muted-foreground mt-1">Track and manage student fees</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Total Fees</p>
              <p className="text-2xl font-bold mt-2">
                {(totalFees / 100000).toFixed(1)}L
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Total Paid</p>
              <p className="text-2xl font-bold text-green-500 mt-2">
                {(totalPaid / 100000).toFixed(1)}L
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Outstanding Balance</p>
              <p className="text-2xl font-bold text-red-500 mt-2">
                {(totalBalance / 100000).toFixed(1)}L
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">Pending Payments</p>
              <p className="text-2xl font-bold text-yellow-500 mt-2">
                {pendingCount}
              </p>
            </CardContent>
          </Card>
        </div>

        <DataTable
          title={`Fee Records (${feeData.length})`}
          data={feeData}
          searchableColumns={['studentName', 'studentId']}
          columns={[
            { key: 'studentName', label: 'Student Name' },
            { key: 'studentId', label: 'Student ID' },
            { key: 'semester', label: 'Semester' },
            { key: 'totalFee', label: 'Total Fee' },
            { key: 'paid', label: 'Paid' },
            { key: 'balance', label: 'Balance' },
            { key: 'status', label: 'Status' },
          ]}
        />
      </div>
    </MainLayout>
  )
}

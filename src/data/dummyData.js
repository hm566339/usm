export const authUsers = [
  {
    id: 'U001',
    name: 'Admin User',
    email: 'admin@university.edu',
    password: 'password',
    role: 'admin'
  },
  {
    id: 'U002',
    name: 'Student User',
    email: 'student@university.edu',
    password: 'student123',
    role: 'student'
  },
  {
    id: 'U003',
    name: 'Faculty User',
    email: 'faculty@university.edu',
    password: 'faculty123',
    role: 'faculty'
  }
]

export const ensureLoginData = () => {
  const stored = localStorage.getItem('loginData')
  if (!stored) {
    localStorage.setItem('loginData', JSON.stringify(authUsers))
    return authUsers
  }

  try {
    return JSON.parse(stored)
  } catch {
    localStorage.setItem('loginData', JSON.stringify(authUsers))
    return authUsers
  }
}

export const dashboardStats = [
  {
    title: 'Total Students',
    value: 2847,
    trend: 12,
    icon: 'Users',
    description: 'Active students'
  },
  {
    title: 'Total Faculty',
    value: 156,
    trend: 5,
    icon: 'Users',
    description: 'Teaching staff'
  },
  {
    title: 'Courses Running',
    value: 48,
    trend: 8,
    icon: 'BookOpen',
    description: 'Active courses'
  },
  {
    title: 'Total Revenue',
    value: 2847500,
    trend: 15,
    icon: 'DollarSign',
    unit: 'PKR',
    description: 'This semester'
  }
]

export const recentActivities = [
  { id: 1, action: 'New Student Enrollment', user: 'John Doe', time: '2 hours ago', type: 'enrollment' },
  { id: 2, action: 'Assignment Submitted', user: 'Jane Smith', time: '4 hours ago', type: 'submission' },
  { id: 3, action: 'Exam Schedule Released', user: 'Admin', time: '1 day ago', type: 'exam' },
  { id: 4, action: 'Fee Payment Received', user: 'Ahmed Hassan', time: '2 days ago', type: 'payment' },
]

export const studentData = [
  {
    id: 'STU001',
    name: 'John Doe',
    email: 'john@university.edu',
    phone: '+92-300-1234567',
    department: 'Computer Science',
    semester: 5,
    status: 'Active'
  },
  {
    id: 'STU002',
    name: 'Jane Smith',
    email: 'jane@university.edu',
    phone: '+92-300-1234568',
    department: 'Business Administration',
    semester: 4,
    status: 'Active'
  },
  {
    id: 'STU003',
    name: 'Ahmed Hassan',
    email: 'ahmed@university.edu',
    phone: '+92-300-1234569',
    department: 'Engineering',
    semester: 6,
    status: 'Active'
  },
  {
    id: 'STU004',
    name: 'Sarah Khan',
    email: 'sarah@university.edu',
    phone: '+92-300-1234570',
    department: 'Medicine',
    semester: 3,
    status: 'Inactive'
  },
  {
    id: 'STU005',
    name: 'Michael Brown',
    email: 'michael@university.edu',
    phone: '+92-300-1234571',
    department: 'Law',
    semester: 2,
    status: 'Active'
  },
]

export const facultyData = [
  {
    id: 'FAC001',
    name: 'Dr. Ali Khan',
    email: 'ali.khan@university.edu',
    phone: '+92-300-1234567',
    department: 'Computer Science',
    qualification: 'PhD',
    status: 'Active'
  },
  {
    id: 'FAC002',
    name: 'Prof. Fatima Zahra',
    email: 'fatima.zahra@university.edu',
    phone: '+92-300-1234568',
    department: 'Business Administration',
    qualification: 'MBA',
    status: 'Active'
  },
  {
    id: 'FAC003',
    name: 'Dr. Hassan Ahmed',
    email: 'hassan@university.edu',
    phone: '+92-300-1234569',
    department: 'Engineering',
    qualification: 'PhD',
    status: 'Active'
  },
]

export const courseData = [
  {
    id: 'CS101',
    name: 'Introduction to Programming',
    code: 'CS101',
    credits: 3,
    instructor: 'Dr. Ali Khan',
    students: 85,
    status: 'Active'
  },
  {
    id: 'CS201',
    name: 'Data Structures',
    code: 'CS201',
    credits: 3,
    instructor: 'Dr. Ali Khan',
    students: 62,
    status: 'Active'
  },
  {
    id: 'BIZ101',
    name: 'Business Fundamentals',
    code: 'BIZ101',
    credits: 4,
    instructor: 'Prof. Fatima Zahra',
    students: 95,
    status: 'Active'
  },
]

export const attendanceData = [
  { id: 1, studentName: 'John Doe', courseCode: 'CS101', date: '2024-01-15', status: 'Present' },
  { id: 2, studentName: 'Jane Smith', courseCode: 'BIZ101', date: '2024-01-15', status: 'Present' },
  { id: 3, studentName: 'Ahmed Hassan', courseCode: 'CS201', date: '2024-01-15', status: 'Absent' },
  { id: 4, studentName: 'Sarah Khan', courseCode: 'CS101', date: '2024-01-15', status: 'Late' },
]

export const examData = [
  {
    id: 'EX001',
    title: 'Programming Midterm',
    course: 'CS101',
    date: '2024-02-20',
    time: '10:00 AM',
    room: 'A-101',
    totalStudents: 85
  },
  {
    id: 'EX002',
    title: 'Data Structures Exam',
    course: 'CS201',
    date: '2024-02-25',
    time: '02:00 PM',
    room: 'B-205',
    totalStudents: 62
  },
]

export const studentPortalData = {
  profile: {
    name: 'John Doe',
    email: 'john.doe@university.edu',
    department: 'Computer Science',
    semester: 5,
    attendance: 92,
    feeStatus: 'Paid'
  },
  attendanceChart: [
    { month: 'Jan', percentage: 92 },
    { month: 'Feb', percentage: 88 },
    { month: 'Mar', percentage: 95 },
    { month: 'Apr', percentage: 90 },
    { month: 'May', percentage: 93 },
    { month: 'Jun', percentage: 94 },
  ],
  courses: [
    { code: 'CS101', name: 'Programming', instructor: 'Dr. Ali Khan', credits: 3 },
    { code: 'CS201', name: 'Data Structures', instructor: 'Dr. Ali Khan', credits: 3 },
    { code: 'CS301', name: 'Database Systems', instructor: 'Prof. Ahmed', credits: 3 },
    { code: 'CS401', name: 'Web Development', instructor: 'Dr. Hassan', credits: 4 },
  ]
}

export const facultyPortalData = {
  profile: {
    name: 'Dr. John Smith',
    email: 'john.smith@university.edu',
    department: 'Computer Science'
  },
  courses: [
    { id: 1, name: 'Data Structures', students: 45, schedule: 'MWF 10:00 AM' },
    { id: 2, name: 'Web Development', students: 38, schedule: 'TTh 2:00 PM' },
    { id: 3, name: 'Database Systems', students: 32, schedule: 'MWF 1:00 PM' },
  ],
  announcements: [
    'Final exam schedule released',
    'Grade submission deadline extended to May 15',
    'Department meeting on May 10 at 2 PM'
  ],
  events: [
    'May 8: Final Exams Begin',
    'May 10: Department Meeting',
    'May 15: Grade Submission Deadline'
  ],
  scheduleRows: [
    { time: '10:00 AM', mon: 'Data Structures', tue: '', wed: 'Data Structures', thu: '', fri: 'Data Structures' },
    { time: '1:00 PM', mon: 'Database Systems', tue: '', wed: 'Database Systems', thu: '', fri: 'Database Systems' },
    { time: '2:00 PM', mon: '', tue: 'Web Development', wed: '', thu: 'Web Development', fri: '' },
  ]
}

export const feeData = [
  {
    id: 'FEE001',
    studentName: 'John Doe',
    studentId: 'STU001',
    semester: 5,
    totalFee: 150000,
    paid: 150000,
    balance: 0,
    status: 'Paid'
  },
  {
    id: 'FEE002',
    studentName: 'Jane Smith',
    studentId: 'STU002',
    semester: 4,
    totalFee: 150000,
    paid: 100000,
    balance: 50000,
    status: 'Pending'
  },
  {
    id: 'FEE003',
    studentName: 'Ahmed Hassan',
    studentId: 'STU003',
    semester: 6,
    totalFee: 150000,
    paid: 0,
    balance: 150000,
    status: 'Overdue'
  },
]

export const chartData = [
  { month: 'Jan', students: 1200, faculty: 45, revenue: 45000 },
  { month: 'Feb', students: 1400, faculty: 48, revenue: 52000 },
  { month: 'Mar', students: 1800, faculty: 50, revenue: 68000 },
  { month: 'Apr', students: 2100, faculty: 52, revenue: 75000 },
  { month: 'May', students: 2400, faculty: 55, revenue: 85000 },
  { month: 'Jun', students: 2847, faculty: 58, revenue: 98000 },
]

export const notificationData = [
  {
    id: 1,
    title: 'New Student Registration',
    message: '150 new students have registered for Fall 2024',
    timestamp: '2024-01-15 10:30',
    status: 'unread'
  },
  {
    id: 2,
    title: 'Exam Schedule Update',
    message: 'Final exam schedule has been updated',
    timestamp: '2024-01-14 15:45',
    status: 'read'
  },
  {
    id: 3,
    title: 'Fee Payment Reminder',
    message: '45 students have pending fee payments',
    timestamp: '2024-01-13 09:00',
    status: 'read'
  },
]

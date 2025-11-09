// src/pages/dashboard/AdminDashboard.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { 
  Users, 
  BookOpen, 
  CreditCard, 
  TrendingUp,
  BarChart3,
  Clock,
  AlertCircle,
  UserCheck,
  Settings,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Calendar
} from 'lucide-react'

const AdminDashboard = () => {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Access user data
  const userData = user?.user

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        // Mock data for admin dashboard
        const mockData = {
          overview: {
            total_students: 156,
            total_courses: 12,
            total_revenue: 125000,
            total_enrollments: 487,
            pending_approvals: 8,
            active_sessions: 3,
            support_tickets: 12,
            completion_rate: 78
          },
          recent_enrollments: [
            {
              id: 1,
              User: {
                full_name: "Rahul Sharma",
                email: "rahul@example.com"
              },
              Course: {
                title: "SAP ABAP Basics"
              },
              enrollment_date: new Date().toISOString(),
              status: "active"
            },
            {
              id: 2,
              User: {
                full_name: "Priya Patel",
                email: "priya@example.com"
              },
              Course: {
                title: "Advanced ABAP Programming"
              },
              enrollment_date: new Date().toISOString(),
              status: "active"
            },
            {
              id: 3,
              User: {
                full_name: "Amit Kumar",
                email: "amit@example.com"
              },
              Course: {
                title: "SAP Fiori Development"
              },
              enrollment_date: new Date().toISOString(),
              status: "pending"
            }
          ],
          course_performance: [
            {
              id: 1,
              title: "SAP ABAP Basics",
              enrollment_count: 120,
              avg_progress: 75,
              revenue: 45000,
              rating: 4.8
            },
            {
              id: 2,
              title: "Advanced ABAP Programming",
              enrollment_count: 85,
              avg_progress: 68,
              revenue: 38000,
              rating: 4.9
            },
            {
              id: 3,
              title: "SAP Fiori Development",
              enrollment_count: 65,
              avg_progress: 72,
              revenue: 32000,
              rating: 4.7
            }
          ],
          system_health: {
            server_uptime: "99.9%",
            active_users: 45,
            storage_used: "65%",
            last_backup: new Date().toISOString()
          }
        }
        setDashboardData(mockData)
      } catch (err) {
        console.error('Error fetching admin dashboard:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  const { overview, recent_enrollments, course_performance, system_health } = dashboardData || {}

  const stats = [
    {
      name: 'Total Students',
      value: overview?.total_students || 0,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+12%',
      changeType: 'positive'
    },
    {
      name: 'Total Courses',
      value: overview?.total_courses || 0,
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+5%',
      changeType: 'positive'
    },
    {
      name: 'Total Revenue',
      value: `₹${(overview?.total_revenue || 0).toLocaleString()}`,
      icon: CreditCard,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+23%',
      changeType: 'positive'
    },
    {
      name: 'Enrollments',
      value: overview?.total_enrollments || 0,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: '+8%',
      changeType: 'positive'
    }
  ]

  const quickActions = [
    {
      name: 'Pending Approvals',
      value: overview?.pending_approvals || 0,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      href: '/dashboard/students'
    },
    {
      name: 'Active Sessions',
      value: overview?.active_sessions || 0,
      icon: Clock,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      href: '/dashboard/sessions'
    },
    {
      name: 'Support Tickets',
      value: overview?.support_tickets || 0,
      icon: MessageCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      href: '/dashboard/support'
    },
    {
      name: 'System Health',
      value: system_health?.server_uptime || '99.9%',
      icon: CheckCircle2,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      href: '/dashboard/settings'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-bold mb-3">
              Welcome back, {userData?.full_name || 'Admin'}! 👋
            </h1>
            <p className="text-primary-100 text-lg mb-6 max-w-2xl">
              Manage your SAP ABAP learning platform. Here's what's happening today.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <CheckCircle2 className="w-4 h-4 text-green-300" />
                <span className="font-medium">System: {system_health?.server_uptime || '99.9%'} Uptime</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <Users className="w-4 h-4 text-blue-300" />
                <span className="font-medium">{overview?.active_users || 45} Active Users</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                <Calendar className="w-4 h-4 text-purple-300" />
                <span className="font-medium">Last Backup: {new Date(system_health?.last_backup).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 lg:mt-0 lg:ml-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold">{overview?.completion_rate || 78}%</div>
              <div className="text-primary-200 text-sm">Completion Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={stat.name} 
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor} transition-transform duration-300 hover:scale-110`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-4">
            {quickActions.map((action, index) => (
              <Link
                key={action.name}
                to={action.href}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${action.bgColor} group-hover:bg-white transition-colors`}>
                    <action.icon className={`w-5 h-5 ${action.color}`} />
                  </div>
                  <span className="font-medium text-gray-700 group-hover:text-primary-600">{action.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">{action.value}</div>
                  <div className="text-sm text-gray-500">Manage</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Enrollments */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Enrollments</h2>
            <Link to="/dashboard/students" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center space-x-1 transition-colors duration-200">
              <span>View all</span>
              <Users className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recent_enrollments?.slice(0, 5).map((enrollment) => (
              <div key={enrollment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200 group">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {enrollment.User.full_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                      {enrollment.User.full_name}
                    </h3>
                    <p className="text-sm text-gray-500">{enrollment.User.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{enrollment.Course.title}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      enrollment.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {enrollment.status}
                    </span>
                    <p className="text-sm text-gray-500">
                      {new Date(enrollment.enrollment_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course Performance */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Course Performance</h2>
          <BarChart3 className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="space-y-4">
          {course_performance?.slice(0, 5).map((course, index) => (
            <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-primary-300 transition-colors duration-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500">
                    {course.enrollment_count} enrollments • {Math.round(course.avg_progress)}% avg progress
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary-600">
                  ₹{course.revenue?.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">Revenue</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
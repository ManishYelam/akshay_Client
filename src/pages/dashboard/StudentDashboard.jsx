// src/pages/dashboard/StudentDashboard.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { 
  BookOpen, 
  Clock, 
  Award, 
  TrendingUp,
  Play,
  Calendar,
  FileText,
  Users,
  Star
} from 'lucide-react'
// import { studentAPI } from '../../services/api'

const StudentDashboard = () => {
  const { user } = useAuth()
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Access user data from the correct structure
  const userData = user?.user

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        // Mock data - replace with actual API call
        const mockData = {
          overview: {
            total_courses: 5,
            active_courses: 3,
            completed_courses: 2,
            average_progress: 68
          },
          recent_enrollments: [
            {
              id: 1,
              progress: 85,
              Course: {
                id: 1,
                title: "SAP ABAP Basics",
                level: "Beginner",
                instructor: "Akshay Kumar",
                duration: "6 weeks",
                rating: 4.8,
                thumbnail_image: "/images/course-placeholder.jpg"
              }
            },
            {
              id: 2,
              progress: 45,
              Course: {
                id: 2,
                title: "Advanced ABAP Programming",
                level: "Intermediate",
                instructor: "Akshay Kumar",
                duration: "8 weeks",
                rating: 4.9,
                thumbnail_image: "/images/course-placeholder.jpg"
              }
            },
            {
              id: 3,
              progress: 20,
              Course: {
                id: 3,
                title: "SAP Fiori Development",
                level: "Advanced",
                instructor: "Akshay Kumar",
                duration: "10 weeks",
                rating: 4.7,
                thumbnail_image: "/images/course-placeholder.jpg"
              }
            }
          ],
          learning_stats: {
            last_active: new Date().toISOString(),
            streak_days: 12,
            total_study_hours: 45,
            assignments_completed: 8
          },
          upcoming_sessions: [
            {
              id: 1,
              title: "Live Q&A Session",
              course: "SAP ABAP Basics",
              date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
              duration: "60 mins",
              instructor: "Akshay Kumar"
            }
          ]
        }
        
        setDashboardData(mockData)
        
        // Uncomment when API is ready:
        // const response = await studentAPI.getDashboard()
        // setDashboardData(response.data)
      } catch (err) {
        setError('Failed to load dashboard data. Please try again.')
        console.error('Error fetching dashboard:', err)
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
          <p className="text-gray-600 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 max-w-md mx-auto">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-red-800 mb-2">Unable to Load Dashboard</h3>
          <p className="text-red-600 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  const { overview, recent_enrollments, learning_stats, upcoming_sessions } = dashboardData || {}

  const stats = [
    {
      name: 'Total Courses',
      value: overview?.total_courses || 0,
      icon: BookOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Enrolled courses'
    },
    {
      name: 'Active Courses',
      value: overview?.active_courses || 0,
      icon: Play,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Currently learning'
    },
    {
      name: 'Completed',
      value: overview?.completed_courses || 0,
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Courses finished'
    },
    {
      name: 'Avg Progress',
      value: `${overview?.average_progress || 0}%`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Overall progress'
    }
  ]

  const learningAchievements = [
    {
      icon: Clock,
      label: 'Study Streak',
      value: `${learning_stats?.streak_days || 0} days`,
      color: 'text-green-600'
    },
    {
      icon: FileText,
      label: 'Assignments',
      value: `${learning_stats?.assignments_completed || 0} completed`,
      color: 'text-blue-600'
    },
    {
      icon: Users,
      label: 'Study Hours',
      value: `${learning_stats?.total_study_hours || 0} hours`,
      color: 'text-purple-600'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-accent-600 rounded-2xl p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <h1 className="text-3xl lg:text-4xl font-bold mb-3">
              Welcome back, {userData?.name || 'Student'}! 👋
            </h1>
            <p className="text-primary-100 text-lg mb-6 max-w-2xl">
              Continue your SAP ABAP learning journey. You're making great progress towards becoming an SAP expert!
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              {learningAchievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  <achievement.icon className={`w-4 h-4 ${achievement.color}`} />
                  <span className="font-medium">{achievement.value}</span>
                  <span className="text-primary-200">{achievement.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 lg:mt-0 lg:ml-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold">{overview?.average_progress || 0}%</div>
              <div className="text-primary-200 text-sm">Overall Progress</div>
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
                <p className="text-xs text-gray-500">{stat.description}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor} transition-transform duration-300 hover:scale-110`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Enrollments */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Your Courses</h2>
            <Link 
              to="/dashboard/courses" 
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center space-x-1 transition-colors duration-200"
            >
              <span>View all</span>
              <Play className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="space-y-4">
            {recent_enrollments?.slice(0, 4).map((enrollment) => (
              <div 
                key={enrollment.id} 
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
              >
                <div className="relative">
                  <img
                    src={enrollment.Course.thumbnail_image || '/images/course-placeholder.jpg'}
                    alt={enrollment.Course.title}
                    className="w-14 h-14 rounded-lg object-cover shadow-sm"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                    <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center">
                      <BookOpen className="w-3 h-3 text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate group-hover:text-primary-600 transition-colors">
                    {enrollment.Course.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs text-gray-500">{enrollment.Course.level}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-500">{enrollment.Course.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">{enrollment.progress}%</div>
                  <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden mt-1">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        enrollment.progress >= 80 ? 'bg-green-500' : 
                        enrollment.progress >= 50 ? 'bg-blue-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${enrollment.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            {(!recent_enrollments || recent_enrollments.length === 0) && (
              <div className="text-center py-12 text-gray-500">
                <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">No courses enrolled yet</p>
                <p className="text-sm mb-4">Start your SAP ABAP journey today!</p>
                <Link 
                  to="/courses" 
                  className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Browse Courses</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Schedule */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Schedule</h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {upcoming_sessions?.length > 0 ? (
              upcoming_sessions.map((session) => (
                <div key={session.id} className="p-4 border border-blue-100 bg-blue-50 rounded-xl">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Clock className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{session.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{session.course}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span>📅 {new Date(session.date).toLocaleDateString()}</span>
                        <span>⏱️ {session.duration}</span>
                        <span>👨‍🏫 {session.instructor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-medium mb-2">No upcoming sessions</p>
                <p className="text-sm">Your next live session will appear here</p>
              </div>
            )}
            
            {/* Quick Join Section */}
            <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 border border-green-100 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                <Play className="w-4 h-4 text-green-600" />
                <span>Continue Learning</span>
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                Pick up where you left off and continue your SAP ABAP journey.
              </p>
              <Link 
                to="/dashboard/courses" 
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                <Play className="w-4 h-4" />
                <span>Resume Learning</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/courses"
            className="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 hover:scale-105 group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <p className="font-semibold text-gray-700 group-hover:text-primary-600 mb-1">Browse Courses</p>
            <p className="text-sm text-gray-500">Explore new SAP courses</p>
          </Link>
          
          <Link
            to="/dashboard/certificates"
            className="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 hover:scale-105 group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-200 transition-colors">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <p className="font-semibold text-gray-700 group-hover:text-primary-600 mb-1">My Certificates</p>
            <p className="text-sm text-gray-500">View your achievements</p>
          </Link>
          
          <Link
            to="/dashboard/profile"
            className="p-6 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 hover:scale-105 group"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-200 transition-colors">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <p className="font-semibold text-gray-700 group-hover:text-primary-600 mb-1">Progress Report</p>
            <p className="text-sm text-gray-500">Track your learning journey</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
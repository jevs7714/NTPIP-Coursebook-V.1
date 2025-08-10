import { useNavigate } from 'react-router-dom'
import DashNav from '../navigation/dashNav'
import './courses.css'

const Courses = () => {
  const navigate = useNavigate()

  const handleBackToDashboard = () => {
    navigate('/dashboard')
  }

  // Sample course data - reduced to 4 courses
  const courses = [
    {
      id: 1,
      title: "Professional Ethics & Standards",
      description: "Master professional conduct, ethical principles, and educational standards through comprehensive learning modules.",
      category: "Professional Development",
      duration: "8 weeks",
      level: "Intermediate",
      progress: 100,
      status: "completed",
      instructor: "Dr. Maria Santos",
      rating: 4.8,
      students: 245,
      image: "🎓"
    },
    {
      id: 2,
      title: "Leadership in Education",
      description: "Develop essential leadership skills and strategic thinking for educational leadership roles and management.",
      category: "Leadership",
      duration: "10 weeks",
      level: "Advanced",
      progress: 75,
      status: "in-progress",
      instructor: "Prof. Juan Dela Cruz",
      rating: 4.9,
      students: 189,
      image: "👑"
    },
    {
      id: 3,
      title: "Digital Learning Technologies",
      description: "Explore cutting-edge digital tools and technologies to enhance learning experiences and engagement.",
      category: "Technology",
      duration: "12 weeks",
      level: "Beginner",
      progress: 0,
      status: "not-started",
      instructor: "Engr. Carlos Mendoza",
      rating: 4.6,
      students: 156,
      image: "💻"
    },
    {
      id: 4,
      title: "Student Assessment & Evaluation",
      description: "Learn effective assessment strategies and evaluation methods for comprehensive student learning outcomes.",
      category: "Assessment",
      duration: "8 weeks",
      level: "Intermediate",
      progress: 0,
      status: "not-started",
      instructor: "Prof. Roberto Santos",
      rating: 4.7,
      students: 203,
      image: "📊"
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="status-badge completed">✓ Completed</span>
      case 'in-progress':
        return <span className="status-badge in-progress">🔄 In Progress</span>
      case 'started':
        return <span className="status-badge started">▶ Started</span>
      default:
        return <span className="status-badge not-started">⏸ Not Started</span>
    }
  }

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#28a745'
      case 'in-progress':
        return '#007bff'
      case 'started':
        return '#ffc107'
      default:
        return '#e9ecef'
    }
  }

  return (
    <div className="courses-page">
      <DashNav activePage="courses" />
      
      {/* Main Content */}
      <div className="courses-main-content">
        {/* Main Courses Content */}
        <main className="courses-content">
          {/* Page Header */}
          <section className="page-header">
            <div className="header-content">
              <div className="header-text">
                <h2 className="page-title">Professional Development Courses</h2>
                <p className="page-subtitle">Enhance your skills with our comprehensive courses designed for educators</p>
              </div>
              <div className="header-actions">
                <button className="filter-button">
                  <span className="filter-icon">🔍</span>
                  Filter
                </button>
                <button className="search-button">
                  <span className="search-icon">📋</span>
                  Search
                </button>
              </div>
            </div>
          </section>

          {/* Course Grid */}
          <section className="courses-grid">
            <div className="grid-header">
              <h3 className="section-title">Available Courses ({courses.length})</h3>
              <div className="view-options">
                <button className="view-option active">Grid View</button>
                <button className="view-option">List View</button>
              </div>
            </div>
            
            <div className="course-cards">
              {courses.map((course) => (
                <div key={course.id} className="course-card">
                  <div className="course-header">
                    <div className="course-image">{course.image}</div>
                    <div className="course-header-right">
                      <div className="course-category">{course.category}</div>
                      {getStatusBadge(course.status)}
                    </div>
                  </div>
                  
                  <div className="course-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-description">{course.description}</p>
                    
                    <div className="course-meta">
                      <div className="meta-item">
                        <span className="meta-icon">👨‍🏫</span>
                        <span className="meta-text">{course.instructor}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        <span className="meta-text">{course.duration}</span>
                      </div>
                      <div className="meta-item">
                        <span className="meta-icon">📊</span>
                        <span className="meta-text">{course.level}</span>
                      </div>
                    </div>
                    
                    <div className="course-stats">
                      <div className="stat-item">
                        <span className="stat-icon">⭐</span>
                        <span className="stat-value">{course.rating}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-icon">👥</span>
                        <span className="stat-value">{course.students} students</span>
                      </div>
                    </div>
                    
                    {course.status !== 'not-started' && (
                      <div className="course-progress">
                        <div className="progress-info">
                          <span className="progress-label">Progress</span>
                          <span className="progress-value">{course.progress}%</span>
                        </div>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{
                              width: `${course.progress}%`,
                              backgroundColor: getProgressColor(course.status)
                            }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="course-actions">
                    {course.status === 'not-started' ? (
                      <button className="enroll-button">
                        <span className="button-icon">📚</span>
                        Enroll Now
                      </button>
                    ) : course.status === 'completed' ? (
                      <button className="view-certificate-button">
                        <span className="button-icon">🏆</span>
                        View Certificate
                      </button>
                    ) : (
                      <button className="continue-button">
                        <span className="button-icon">▶️</span>
                        Continue Learning
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Back to Dashboard Button */}
      <div className="back-to-dashboard-section">
        <button 
          type="button" 
          className="back-to-dashboard-button"
          onClick={handleBackToDashboard}
        >
          <span className="back-icon">←</span>
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  )
}

export default Courses

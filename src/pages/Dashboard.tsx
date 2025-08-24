import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Upload, TrendingUp, User } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { user, signOut } = useAuth()

  const yearLevels = [
    { level: 100, label: '100 Level', count: 0, color: 'bg-green-500' },
    { level: 200, label: '200 Level', count: 0, color: 'bg-blue-500' },
    { level: 300, label: '300 Level', count: 0, color: 'bg-yellow-500' },
    { level: 400, label: '400 Level', count: 0, color: 'bg-orange-500' },
    { level: 500, label: '500 Level', count: 0, color: 'bg-red-500' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">Past Questions Hub</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span className="text-sm text-muted-foreground">{user?.email}</span>
            </div>
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
          <p className="text-muted-foreground">Continue your learning journey with our comprehensive past questions collection.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Available for practice</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Questions Attempted</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Keep practicing!</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0%</div>
              <p className="text-xs text-muted-foreground">Start practicing to see your progress</p>
            </CardContent>
          </Card>
        </div>

        {/* Year Levels */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Browse by Year Level</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {yearLevels.map((year) => (
              <Link key={year.level} to={`/questions/${year.level}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{year.label}</CardTitle>
                      <Badge variant="secondary">{year.count} questions</Badge>
                    </div>
                    <CardDescription>
                      Practice questions for {year.label} students
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5" />
                <span>Browse All Questions</span>
              </CardTitle>
              <CardDescription>
                Explore our complete collection of past questions across all subjects and levels
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/questions">
                <Button className="w-full">Browse Questions</Button>
              </Link>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload Documents</span>
              </CardTitle>
              <CardDescription>
                Upload PDF documents with past questions to expand the collection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/upload">
                <Button variant="outline" className="w-full">Upload PDF</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
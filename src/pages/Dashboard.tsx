// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useEffect } from "react"; // Added useEffect
// import { useAuth } from "@/contexts/AuthContext";
// import { documentApi } from "@/lib/api"; // Import documentApi
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { BookOpen, Upload, TrendingUp, User } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useToast } from "@/hooks/use-toast"; // Added useToast

// interface YearLevel {
//   level: number;
//   label: string;
//   count: number;
//   color: string;
// }

// export default function Dashboard() {
//   const { user, signOut } = useAuth();
//   const { toast } = useToast();
//   const [yearLevels, setYearLevels] = useState<YearLevel[]>([
//     { level: 100, label: "100 Level", count: 0, color: "bg-green-500" },
//     { level: 200, label: "200 Level", count: 0, color: "bg-blue-500" },
//     { level: 300, label: "300 Level", count: 0, color: "bg-yellow-500" },
//     { level: 400, label: "400 Level", count: 0, color: "bg-orange-500" },
//     { level: 500, label: "500 Level", count: 0, color: "bg-red-500" },
//   ]);
//   const [totalDocuments, setTotalDocuments] = useState(0);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const fetchDocumentCounts = async () => {
//       if (!user) {
//         console.warn("No user found");
//         toast({
//           title: "Authentication Error",
//           description: "Please log in to view document counts.",
//           variant: "destructive",
//         });
//         return;
//       }

//       setLoading(true);
//       try {
//         // Fetch all documents
//         const response = await documentApi.getDocuments();
//         console.log("Documents fetched for dashboard:", response.documents);

//         if (!response?.documents || !Array.isArray(response.documents)) {
//           throw new Error(
//             "Invalid response structure: documents array not found"
//           );
//         }

//         // Calculate total document count
//         setTotalDocuments(response.documents.length);

//         // Calculate counts per year level
//         const countsByYearLevel = response.documents.reduce(
//           (acc: Record<number, number>, doc: { year_level: number }) => {
//             acc[doc.year_level] = (acc[doc.year_level] || 0) + 1;
//             return acc;
//           },
//           {}
//         );

//         // Update yearLevels with counts
//         setYearLevels((prev) =>
//           prev.map((year) => ({
//             ...year,
//             count: countsByYearLevel[year.level] || 0,
//           }))
//         );
//       } catch (error: any) {
//         console.error("Error fetching document counts:", {
//           message: error.message,
//           status: error.status,
//           response: error.response,
//           stack: error.stack,
//         });
//         toast({
//           title: "Error fetching document counts",
//           description:
//             error.message ||
//             "Failed to load document counts. Please try again later.",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocumentCounts();
//   }, [user, toast]);

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <BookOpen className="h-8 w-8 text-primary" />
//             <h1 className="text-2xl font-bold">Past Questions Hub</h1>
//           </div>
//           <div className="flex items-center space-x-4">
//             <div className="flex items-center space-x-2">
//               <User className="h-4 w-4" />
//               <span className="text-sm text-muted-foreground">
//                 {user?.email}
//               </span>
//             </div>
//             <Button variant="outline" onClick={signOut}>
//               Sign Out
//             </Button>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8">
//         {/* Welcome Section */}
//         <div className="mb-8">
//           <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
//           <p className="text-muted-foreground">
//             Continue your learning journey with our comprehensive past questions
//             collection.
//           </p>
//         </div>

//         {/* Quick Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 Total Questions
//               </CardTitle>
//               <BookOpen className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">
//                 {loading ? "Loading..." : totalDocuments}
//               </div>
//               <p className="text-xs text-muted-foreground">
//                 Available for practice
//               </p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 Questions Attempted
//               </CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">0</div>
//               <p className="text-xs text-muted-foreground">Keep practicing!</p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 Success Rate
//               </CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">100%</div>
//               <p className="text-xs text-muted-foreground">
//                 Start practicing to see your progress
//               </p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Year Levels */}
//         <div className="mb-8">
//           <h3 className="text-xl font-semibold mb-4">Browse by Year Level</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {yearLevels.map((year) => (
//               <Link key={year.level} to={`/questions/${year.level}`}>
//                 <Card className="hover:shadow-md transition-shadow cursor-pointer">
//                   <CardHeader>
//                     <div className="flex items-center justify-between">
//                       <CardTitle className="text-lg">{year.label}</CardTitle>
//                       <Badge variant="secondary">
//                         {loading ? "Loading..." : `${year.count} questions`}
//                       </Badge>
//                     </div>
//                     <CardDescription>
//                       Practice questions for {year.label} students
//                     </CardDescription>
//                   </CardHeader>
//                 </Card>
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <BookOpen className="h-5 w-5" />
//                 <span>Browse All Questions</span>
//               </CardTitle>
//               <CardDescription>
//                 Explore our complete collection of past questions across all
//                 subjects and levels
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Link to="/questions">
//                 <Button className="w-full">Browse Questions</Button>
//               </Link>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Upload className="h-5 w-5" />
//                 <span>Upload Documents</span>
//               </CardTitle>
//               <CardDescription>
//                 Upload PDF documents with past questions to expand the
//                 collection
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Link to="/upload">
//                 <Button variant="outline" className="w-full">
//                   Upload PDF
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>
//         </div>
//       </main>
//     </div>
//   );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useEffect } from "react";
// import { useAuth } from "@/contexts/AuthContext";
// import { documentApi, userApi } from "@/lib/api";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { BookOpen, Upload, User, TrendingUp } from "lucide-react"; // Added TrendingUp
// import { Link } from "react-router-dom";
// import { useToast } from "@/hooks/use-toast";

// interface YearLevel {
//   level: number;
//   label: string;
//   count: number;
//   color: string;
// }

// export default function Dashboard() {
//   const { user, signOut } = useAuth();
//   const { toast } = useToast();
//   const [yearLevels, setYearLevels] = useState<YearLevel[]>([
//     { level: 100, label: "100 Level", count: 0, color: "bg-green-500" },
//     { level: 200, label: "200 Level", count: 0, color: "bg-blue-500" },
//     { level: 300, label: "300 Level", count: 0, color: "bg-yellow-500" },
//     { level: 400, label: "400 Level", count: 0, color: "bg-orange-500" },
//     { level: 500, label: "500 Level", count: 0, color: "bg-red-500" },
//   ]);
//   const [totalDocuments, setTotalDocuments] = useState(0);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     console.log("Dashboard useEffect triggered, user:", user);
//     const fetchMetrics = async () => {
//       if (!user) {
//         console.warn("No user found");
//         toast({
//           title: "Authentication Error",
//           description: "Please log in to view dashboard metrics.",
//           variant: "destructive",
//         });
//         return;
//       }

//       setLoading(true);
//       try {
//         // Fetch all documents
//         const response = await documentApi.getDocuments();
//         console.log("Documents fetched for dashboard:", response);

//         if (!response?.documents || !Array.isArray(response.documents)) {
//           throw new Error(
//             "Invalid response structure: documents array not found"
//           );
//         }

//         // Calculate total document count
//         setTotalDocuments(response.documents.length);

//         // Calculate counts per year level
//         const countsByYearLevel = response.documents.reduce(
//           (acc: Record<number, number>, doc: { year_level: number }) => {
//             acc[doc.year_level] = (acc[doc.year_level] || 0) + 1;
//             return acc;
//           },
//           {}
//         );

//         // Update yearLevels with counts
//         setYearLevels((prev) =>
//           prev.map((year) => ({
//             ...year,
//             count: countsByYearLevel[year.level] || 0,
//           }))
//         );

//         // Fetch total users
//         const userResponse = await userApi.getUserCount();
//         console.log("Total users response:", userResponse);
//         setTotalUsers(userResponse.data.totalUsers || 0);
//       } catch (error: any) {
//         console.error("Error fetching dashboard metrics:", {
//           message: error.message,
//           status: error.status,
//           response: error.response,
//           stack: error.stack,
//         });
//         toast({
//           title: "Error fetching metrics",
//           description:
//             error.message || "Failed to load metrics. Please try again later.",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMetrics();
//   }, [user, toast]);

//   console.log("Rendering Dashboard, user:", user, "loading:", loading);

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-background flex items-center justify-center">
//         <p className="text-red-500">Please log in to view the dashboard.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Header */}
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <BookOpen className="h-8 w-8 text-primary" />
//             <h1 className="text-2xl font-bold">Past Questions Hub</h1>
//           </div>
//           <div className="flex items-center space-x-4">
//             <div className="flex items-center space-x-2">
//               <User className="h-4 w-4" />
//               <span className="text-sm text-muted-foreground">
//                 {user?.email}
//               </span>
//             </div>
//             <Button variant="outline" onClick={signOut}>
//               Sign Out
//             </Button>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8">
//         {/* Welcome Section */}
//         <div className="mb-8">
//           <h2 className="text-3xl font-bold mb-2">Welcome back!</h2>
//           <p className="text-muted-foreground">
//             Continue your learning journey with our comprehensive past questions
//             collection.
//           </p>
//         </div>

//         {/* Quick Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 Total Questions
//               </CardTitle>
//               <BookOpen className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">
//                 {loading ? "Loading..." : totalDocuments}
//               </div>
//               <p className="text-xs text-muted-foreground">
//                 Available for practice
//               </p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Total Users</CardTitle>
//               <User className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">
//                 {loading ? "Loading..." : totalUsers}
//               </div>
//               <p className="text-xs text-muted-foreground">Registered users</p>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 Success Rate
//               </CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">100%</div>
//               <p className="text-xs text-muted-foreground">
//                 Start practicing to see your progress
//               </p>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Year Levels */}
//         <div className="mb-8">
//           <h3 className="text-xl font-semibold mb-4">Browse by Year Level</h3>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//             {yearLevels.map((year) => (
//               <Link key={year.level} to={`/questions/${year.level}`}>
//                 <Card className="hover:shadow-md transition-shadow cursor-pointer">
//                   <CardHeader>
//                     <div className="flex items-center justify-between">
//                       <CardTitle className="text-lg">{year.label}</CardTitle>
//                       <Badge variant="secondary">
//                         {loading ? "Loading..." : `${year.count} questions`}
//                       </Badge>
//                     </div>
//                     <CardDescription>
//                       Practice questions for {year.label} students
//                     </CardDescription>
//                   </CardHeader>
//                 </Card>
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Quick Actions */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <BookOpen className="h-5 w-5" />
//                 <span>Browse All Questions</span>
//               </CardTitle>
//               <CardDescription>
//                 Explore our complete collection of past questions across all
//                 subjects and levels
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Link to="/questions">
//                 <Button className="w-full">Browse Questions</Button>
//               </Link>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center space-x-2">
//                 <Upload className="h-5 w-5" />
//                 <span>Upload Documents</span>
//               </CardTitle>
//               <CardDescription>
//                 Upload PDF documents with past questions to expand the
//                 collection
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Link to="/upload">
//                 <Button variant="outline" className="w-full">
//                   Upload PDF
//                 </Button>
//               </Link>
//             </CardContent>
//           </Card>
//         </div>
//       </main>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { documentApi, userApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Upload, User, TrendingUp, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface YearLevel {
  level: number;
  label: string;
  count: number;
  color: string;
}

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const { toast } = useToast();
  const [yearLevels, setYearLevels] = useState<YearLevel[]>([
    { level: 100, label: "100 Level", count: 0, color: "bg-green-500" },
    { level: 200, label: "200 Level", count: 0, color: "bg-blue-500" },
    { level: 300, label: "300 Level", count: 0, color: "bg-yellow-500" },
    { level: 400, label: "400 Level", count: 0, color: "bg-orange-500" },
    { level: 500, label: "500 Level", count: 0, color: "bg-red-500" },
  ]);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const fetchMetrics = async () => {
      if (!user) {
        toast({
          title: "Authentication Error",
          description: "Please log in to view dashboard metrics.",
          variant: "destructive",
        });
        return;
      }

      setLoading(true);
      try {
        const response = await documentApi.getDocuments();
        setTotalDocuments(response.documents?.length || 0);
        const countsByYearLevel = response.documents.reduce(
          (acc: Record<number, number>, doc: { year_level: number }) => {
            acc[doc.year_level] = (acc[doc.year_level] || 0) + 1;
            return acc;
          },
          {}
        );
        setYearLevels((prev) =>
          prev.map((year) => ({
            ...year,
            count: countsByYearLevel[year.level] || 0,
          }))
        );

        const userResponse = await userApi.getUserCount();
        setTotalUsers(userResponse.data.totalUsers || 0);
      } catch (error: any) {
        toast({
          title: "Error fetching metrics",
          description: error.message || "Failed to load metrics.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, [user, toast]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-red-500">Please log in to view the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <BookOpen className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Past Questions Hub</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
            <div className="hidden md:flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span className="text-sm text-muted-foreground">
                {user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={signOut}>
                Sign Out
              </Button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        <div
          className={`md:hidden ${
            isMenuOpen ? "block" : "hidden"
          } bg-card px-4 py-2`}
        >
          <div className="flex flex-col space-y-2">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span className="text-sm text-muted-foreground">
                {user?.email}
              </span>
            </div>
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Welcome back!</h2>
          <p className="text-sm text-muted-foreground">
            Continue your learning journey with our past questions collection.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-2 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Questions
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">
                {loading ? "Loading..." : totalDocuments}
              </div>
              <p className="text-xs text-muted-foreground">
                Available for practice
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <User className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">
                {loading ? "Loading..." : totalUsers}
              </div>
              <p className="text-xs text-muted-foreground">Registered users</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Success Rate
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">100%</div>
              <p className="text-xs text-muted-foreground">
                Start practicing to see progress
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Year Levels */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Browse by Year Level</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {yearLevels.map((year) => (
              <Link key={year.level} to={`/questions/${year.level}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{year.label}</CardTitle>
                      <Badge variant="secondary">
                        {loading ? "Loading..." : `${year.count} questions`}
                      </Badge>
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>Browse All Questions</span>
              </CardTitle>
              <CardDescription>Explore all past questions</CardDescription>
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
                <Upload className="h-4 w-4" />
                <span>Upload Documents</span>
              </CardTitle>
              <CardDescription>Upload PDF documents</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/upload">
                <Button variant="outline" className="w-full">
                  Upload PDF
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

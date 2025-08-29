/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Upload as UploadIcon, ArrowLeft, FileText } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useAuth } from "@/contexts/AuthContext";
// import { uploadApi } from "@/lib/api";

// export default function Upload() {
//   const [file, setFile] = useState<File | null>(null);
//   const [subject, setSubject] = useState("");
//   const [yearLevel, setYearLevel] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const { toast } = useToast();
//   const { user } = useAuth();

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];
//     if (
//       selectedFile &&
//       ["application/pdf", "image/png", "image/jpeg"].includes(selectedFile.type)
//     ) {
//       setFile(selectedFile);
//     } else {
//       toast({
//         title: "Invalid file type",
//         description: "Please select a PDF, PNG, or JPEG file",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!file || !subject || !yearLevel || !difficulty) {
//       toast({
//         title: "Missing information",
//         description: "Please fill in all fields and select a file",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) {
//       toast({
//         title: "Authentication required",
//         description: "Please log in to upload files",
//         variant: "destructive",
//       });
//       return;
//     }

//     setUploading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("subject", subject);
//       formData.append("yearLevel", yearLevel);
//       formData.append("difficulty", difficulty);

//       const response = await uploadApi.uploadMedia(formData);

//       toast({
//         title: "Upload successful",
//         description: `PDF uploaded successfully. ${response.data.questions.length} questions processed.`,
//       });

//       // Reset form
//       setFile(null);
//       setSubject("");
//       setYearLevel("");
//       setDifficulty("");
//       const fileInput = document.getElementById(
//         "file-input"
//       ) as HTMLInputElement;
//       if (fileInput) fileInput.value = "";
//     } catch (error: any) {
//       toast({
//         title: "Upload failed",
//         description: error.message || "Failed to upload file",
//         variant: "destructive",
//       });
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <Link to="/dashboard">
//               <Button variant="ghost" size="sm">
//                 <ArrowLeft className="h-4 w-4 mr-2" />
//                 Back to Dashboard
//               </Button>
//             </Link>
//             <div className="flex items-center space-x-2">
//               <UploadIcon className="h-6 w-6 text-primary" />
//               <h1 className="text-xl font-bold">Upload Past Questions</h1>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8 max-w-2xl">
//         <Card>
//           <CardHeader>
//             <CardTitle>Upload Document</CardTitle>
//             <CardDescription>
//               Upload a PDF, PNG, or JPEG containing past questions. The system
//               will extract and categorize the questions automatically.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="file-input">File</Label>
//                 <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
//                   <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
//                   <Input
//                     id="file-input"
//                     type="file"
//                     accept=".pdf,.png,.jpeg"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   <Label htmlFor="file-input" className="cursor-pointer">
//                     <div className="space-y-2">
//                       <Button type="button" variant="outline" asChild>
//                         <span>Choose File</span>
//                       </Button>
//                       <p className="text-sm text-muted-foreground">
//                         {file
//                           ? file.name
//                           : "Select a PDF, PNG, or JPEG file containing past questions"}
//                       </p>
//                     </div>
//                   </Label>
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="subject">Subject</Label>
//                 <Input
//                   id="subject"
//                   placeholder="e.g., Mathematics, Physics, Chemistry"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Year Level</Label>
//                 <Select value={yearLevel} onValueChange={setYearLevel} required>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select year level" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="100">100 Level</SelectItem>
//                     <SelectItem value="200">200 Level</SelectItem>
//                     <SelectItem value="300">300 Level</SelectItem>
//                     <SelectItem value="400">400 Level</SelectItem>
//                     <SelectItem value="500">500 Level</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="space-y-2">
//                 <Label>Difficulty Level</Label>
//                 <Select
//                   value={difficulty}
//                   onValueChange={setDifficulty}
//                   required
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select difficulty level" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="easy">Easy</SelectItem>
//                     <SelectItem value="medium">Medium</SelectItem>
//                     <SelectItem value="hard">Hard</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <Button type="submit" className="w-full" disabled={uploading}>
//                 {uploading ? (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2 animate-spin" />
//                     Uploading...
//                   </>
//                 ) : (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2" />
//                     Upload File
//                   </>
//                 )}
//               </Button>
//             </form>
//           </CardContent>
//         </Card>
//         <Card className="mt-6">
//           <CardHeader>
//             <CardTitle className="text-lg">Upload Guidelines</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-3">
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Ensure the file contains clearly formatted questions with
//                 options and answers
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Questions should be numbered and options should be labeled (A,
//                 B, C, D)
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Include answer keys or mark correct answers clearly
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Maximum file size: 10MB
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// }

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Upload as UploadIcon, ArrowLeft, FileText } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useAuth } from "@/contexts/AuthContext";
// import { uploadApi } from "@/lib/api";

// export default function Upload() {
//   const [file, setFile] = useState<File | null>(null);
//   const [subject, setSubject] = useState("");
//   const [yearLevel, setYearLevel] = useState("");
//   const [difficulty, setDifficulty] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const { toast } = useToast();
//   const { user } = useAuth();

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];
//     if (
//       selectedFile &&
//       ["application/pdf", "image/png", "image/jpeg"].includes(selectedFile.type)
//     ) {
//       setFile(selectedFile);
//     } else {
//       toast({
//         title: "Invalid file type",
//         description: "Please select a PDF, PNG, or JPEG file",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!file || !subject || !yearLevel || !difficulty) {
//       toast({
//         title: "Missing information",
//         description: "Please fill in all fields and select a file",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) {
//       toast({
//         title: "Authentication required",
//         description: "Please log in to upload files",
//         variant: "destructive",
//       });
//       return;
//     }

//     setUploading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("subject", subject);
//       formData.append("yearLevel", yearLevel);
//       formData.append("difficulty", difficulty);

//       await uploadApi.uploadMedia(formData);

//       toast({
//         title: "Upload successful",
//         description:
//           "File uploaded and saved. View it in the Questions folder.",
//       });

//       setFile(null);
//       setSubject("");
//       setYearLevel("");
//       setDifficulty("");
//       const fileInput = document.getElementById(
//         "file-input"
//       ) as HTMLInputElement;
//       if (fileInput) fileInput.value = "";
//     } catch (error: any) {
//       toast({
//         title: "Upload failed",
//         description:
//           error.message || "Failed to upload file. Please try again.",
//         variant: "destructive",
//         duration: 5000,
//       });
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <Link to="/dashboard">
//               <Button variant="ghost" size="sm">
//                 <ArrowLeft className="h-4 w-4 mr-2" />
//                 Back to Dashboard
//               </Button>
//             </Link>
//             <div className="flex items-center space-x-2">
//               <UploadIcon className="h-6 w-6 text-primary" />
//               <h1 className="text-xl font-bold">Upload Questions</h1>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8 max-w-2xl">
//         <Card>
//           <CardHeader>
//             <CardTitle>Upload Document</CardTitle>
//             <CardDescription>
//               Upload a PDF, PNG, or JPEG to store in the Questions folder.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="file-input">File</Label>
//                 <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
//                   <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
//                   <Input
//                     id="file-input"
//                     type="file"
//                     accept=".pdf,.png,.jpeg"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   <Label htmlFor="file-input" className="cursor-pointer">
//                     <div className="space-y-2">
//                       <Button type="button" variant="outline" asChild>
//                         <span>Choose File</span>
//                       </Button>
//                       <p className="text-sm text-muted-foreground">
//                         {file ? file.name : "Select a PDF, PNG, or JPEG file"}
//                       </p>
//                     </div>
//                   </Label>
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="subject">Subject</Label>
//                 <Input
//                   id="subject"
//                   placeholder="e.g., Mathematics, Physics, Chemistry"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Year Level</Label>
//                 <Select value={yearLevel} onValueChange={setYearLevel} required>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select year level" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="100">100 Level</SelectItem>
//                     <SelectItem value="200">200 Level</SelectItem>
//                     <SelectItem value="300">300 Level</SelectItem>
//                     <SelectItem value="400">400 Level</SelectItem>
//                     <SelectItem value="500">500 Level</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="space-y-2">
//                 <Label>Difficulty Level</Label>
//                 <Select
//                   value={difficulty}
//                   onValueChange={setDifficulty}
//                   required
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select difficulty level" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="easy">Easy</SelectItem>
//                     <SelectItem value="medium">Medium</SelectItem>
//                     <SelectItem value="hard">Hard</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <Button type="submit" className="w-full" disabled={uploading}>
//                 {uploading ? (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2 animate-spin" />
//                     Uploading...
//                   </>
//                 ) : (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2" />
//                     Upload File
//                   </>
//                 )}
//               </Button>
//             </form>
//           </CardContent>
//         </Card>
//         <Card className="mt-6">
//           <CardHeader>
//             <CardTitle className="text-lg">Upload Guidelines</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-3">
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Upload a PDF, PNG, or JPEG to store in the Questions folder.
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 All files will be converted to PDF for consistent display.
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Maximum file size: 10MB.
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// }

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Upload as UploadIcon, ArrowLeft, FileText } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useAuth } from "@/contexts/AuthContext";
// import { uploadApi } from "@/lib/api";

// export default function Upload() {
//   const [file, setFile] = useState<File | null>(null);
//   const [subject, setSubject] = useState("");
//   const [yearLevel, setYearLevel] = useState("");
//   const [courseName, setCourseName] = useState("");
//   const [uploading, setUploading] = useState(false);
//   const { toast } = useToast();
//   const { user } = useAuth();

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0];
//     if (
//       selectedFile &&
//       ["application/pdf", "image/png", "image/jpeg"].includes(selectedFile.type)
//     ) {
//       setFile(selectedFile);
//     } else {
//       toast({
//         title: "Invalid file type",
//         description: "Please select a PDF, PNG, or JPEG file",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!file || !subject || !yearLevel || !courseName) {
//       toast({
//         title: "Missing information",
//         description: "Please fill in all fields and select a file",
//         variant: "destructive",
//       });
//       return;
//     }

//     if (!user) {
//       toast({
//         title: "Authentication required",
//         description: "Please log in to upload files",
//         variant: "destructive",
//       });
//       return;
//     }

//     setUploading(true);

//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       formData.append("subject", subject);
//       formData.append("yearLevel", yearLevel);
//       formData.append("difficulty", courseName);

//       await uploadApi.uploadMedia(formData);

//       toast({
//         title: "Upload successful",
//         description:
//           "File uploaded and saved. View it in the Questions folder.",
//       });

//       setFile(null);
//       setSubject("");
//       setYearLevel("");
//       setCourseName("");
//       const fileInput = document.getElementById(
//         "file-input"
//       ) as HTMLInputElement;
//       if (fileInput) fileInput.value = "";
//     } catch (error: any) {
//       toast({
//         title: "Upload failed",
//         description:
//           error.message || "Failed to upload file. Please try again.",
//         variant: "destructive",
//         duration: 5000,
//       });
//     } finally {
//       setUploading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       <header className="border-b bg-card">
//         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <Link to="/dashboard">
//               <Button variant="ghost" size="sm">
//                 <ArrowLeft className="h-4 w-4 mr-2" />
//                 Back to Dashboard
//               </Button>
//             </Link>
//             <div className="flex items-center space-x-2">
//               <UploadIcon className="h-6 w-6 text-primary" />
//               <h1 className="text-xl font-bold">Upload Questions</h1>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8 max-w-2xl">
//         <Card>
//           <CardHeader>
//             <CardTitle>Upload Document</CardTitle>
//             <CardDescription>
//               Upload a PDF, PNG, or JPEG to store in the Questions folder.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 <Label htmlFor="file-input">File</Label>
//                 <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
//                   <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
//                   <Input
//                     id="file-input"
//                     type="file"
//                     accept=".pdf,.png,.jpeg"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   <Label htmlFor="file-input" className="cursor-pointer">
//                     <div className="space-y-2">
//                       <Button type="button" variant="outline" asChild>
//                         <span>Choose File</span>
//                       </Button>
//                       <p className="text-sm text-muted-foreground">
//                         {file ? file.name : "Select a PDF, PNG, or JPEG file"}
//                       </p>
//                     </div>
//                   </Label>
//                 </div>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="subject">Subject</Label>
//                 <Input
//                   id="subject"
//                   placeholder="e.g., Mathematics, Physics, Chemistry"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Year Level</Label>
//                 <Select value={yearLevel} onValueChange={setYearLevel} required>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select year level" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="100">100 Level</SelectItem>
//                     <SelectItem value="200">200 Level</SelectItem>
//                     <SelectItem value="300">300 Level</SelectItem>
//                     <SelectItem value="400">400 Level</SelectItem>
//                     <SelectItem value="500">500 Level</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="course_name">Course Name</Label>
//                 <Input
//                   id="course_name"
//                   placeholder="e.g., Calculus, Mechanics, Organic Chemistry"
//                   value={courseName}
//                   onChange={(e) => setCourseName(e.target.value)}
//                   required
//                 />
//               </div>
//               <Button type="submit" className="w-full" disabled={uploading}>
//                 {uploading ? (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2 animate-spin" />
//                     Uploading...
//                   </>
//                 ) : (
//                   <>
//                     <UploadIcon className="h-4 w-4 mr-2" />
//                     Upload File
//                   </>
//                 )}
//               </Button>
//             </form>
//           </CardContent>
//         </Card>
//         <Card className="mt-6">
//           <CardHeader>
//             <CardTitle className="text-lg">Upload Guidelines</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-3">
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Upload a PDF, PNG, or JPEG to store in the Questions folder.
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 All files will be converted to PDF for consistent display.
//               </p>
//             </div>
//             <div className="flex items-start space-x-3">
//               <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
//               <p className="text-sm text-muted-foreground">
//                 Maximum file size: 10MB.
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// }

import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Upload as UploadIcon, ArrowLeft, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { uploadApi } from "@/lib/api";

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [subject, setSubject] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [courseName, setCourseName] = useState("");
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (
      selectedFile &&
      ["application/pdf", "image/png", "image/jpeg"].includes(selectedFile.type)
    ) {
      setFile(selectedFile);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please select a PDF, PNG, or JPEG file",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file || !subject.trim() || !yearLevel || !courseName.trim()) {
      toast({
        title: "Missing information",
        description: "Please fill in all fields and select a file",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to upload files",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("subject", subject.trim());
      formData.append("yearLevel", yearLevel);
      formData.append("course_name", courseName.trim()); // Fixed from difficulty

      // Debug logging for FormData
      console.log("FormData values:", {
        file: file.name,
        subject: subject.trim(),
        yearLevel,
        course_name: courseName.trim(),
      });

      const response = await uploadApi.uploadMedia(formData);
      console.log("Upload response:", response);

      toast({
        title: "Upload successful",
        description:
          "File uploaded and saved. View it in the Questions folder.",
      });

      setFile(null);
      setSubject("");
      setYearLevel("");
      setCourseName("");
      const fileInput = document.getElementById(
        "file-input"
      ) as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch (error: any) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description:
          error.message || "Failed to upload file. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <UploadIcon className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Upload Questions</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Upload Document</CardTitle>
            <CardDescription>
              Upload a PDF, PNG, or JPEG to store in the Questions folder.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="file-input">File</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <Input
                    id="file-input"
                    type="file"
                    accept=".pdf,.png,.jpeg"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Label htmlFor="file-input" className="cursor-pointer">
                    <div className="space-y-2">
                      <Button type="button" variant="outline" asChild>
                        <span>Choose File</span>
                      </Button>
                      <p className="text-sm text-muted-foreground">
                        {file ? file.name : "Select a PDF, PNG, or JPEG file"}
                      </p>
                    </div>
                  </Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="e.g., Mathematics, Physics, Chemistry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Year Level</Label>
                <Select value={yearLevel} onValueChange={setYearLevel} required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select year level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100">100 Level</SelectItem>
                    <SelectItem value="200">200 Level</SelectItem>
                    <SelectItem value="300">300 Level</SelectItem>
                    <SelectItem value="400">400 Level</SelectItem>
                    <SelectItem value="500">500 Level</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="course_name">Course Name</Label>
                <Input
                  id="course_name"
                  name="course_name" // Added name attribute
                  placeholder="e.g., Calculus, Mechanics, Organic Chemistry"
                  value={courseName}
                  onChange={(e) => {
                    console.log("courseName input:", e.target.value); // Debug logging
                    setCourseName(e.target.value);
                  }}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={uploading}>
                {uploading ? (
                  <>
                    <UploadIcon className="h-4 w-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadIcon className="h-4 w-4 mr-2" />
                    Upload File
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Upload Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-muted-foreground">
                Upload a PDF, PNG, or JPEG to store in the Questions folder.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-muted-foreground">
                All files will be converted to PDF for consistent display.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-muted-foreground">
                Maximum file size: 10MB.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

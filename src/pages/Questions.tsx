/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useEffect } from "react";
// import { Link, useParams } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { FileText, ArrowLeft, Folder } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import { useAuth } from "@/contexts/AuthContext";
// import { documentApi } from "@/lib/api";
// import DocumentPreview from "./DocumentPreview";

// interface MediaDocument {
//   _id: string;
//   file_name: string;
//   file_url: string | null;
//   subject: string;
//   year_level: number;
//   course_name: string; // Changed from difficulty
//   created_at: string;
//   mega_file_id: string;
//   original_file_name?: string; // Optional, if backend supports it
// }

// interface Folder {
//   subject: string;
//   year_level: number;
//   documents: MediaDocument[];
// }

// interface User {
//   id: string;
//   username: string;
//   email: string;
//   role: string;
//   organization: string;
//   createdAt: string;
// }

// export default function Questions() {
//   const { yearLevel } = useParams<{ yearLevel?: string }>();
//   const [folders, setFolders] = useState<Folder[]>([]);
//   const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
//   const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
//   const { toast } = useToast();
//   const { user } = useAuth();

//   // Utility function to extract generic filename
//   const getGenericFileName = (fileName: string): string => {
//     // If original_file_name exists, use it
//     if (fileName.includes("_")) {
//       const parts = fileName.split("_");
//       // Remove UUID (first part) and join the rest
//       const genericName = parts.slice(1).join("_");
//       // Optionally remove .pdf extension
//       return genericName.replace(/\.pdf$/, "");
//     }
//     // Fallback to file_name without extension
//     return fileName.replace(/\.pdf$/, "");
//   };

//   useEffect(() => {
//     const fetchDocuments = async () => {
//       const token = localStorage.getItem("token");
//       if (!user || !token) {
//         console.warn("No user or token found. User:", user, "Token:", token);
//         toast({
//           title: "Authentication Error",
//           description: "Please log in to view documents.",
//           variant: "destructive",
//         });
//         return;
//       }

//       setLoading(true);
//       try {
//         const response = await documentApi.getDocuments(yearLevel);
//         console.log("Documents fetched:", response.documents);

//         if (!response?.documents || !Array.isArray(response.documents)) {
//           throw new Error(
//             "Invalid response structure: documents array not found"
//           );
//         }

//         const grouped = response.documents.reduce(
//           (acc: Record<string, Folder>, doc: MediaDocument) => {
//             const key = `${doc.subject}_${doc.year_level}`;
//             if (!acc[key]) {
//               acc[key] = {
//                 subject: doc.subject,
//                 year_level: doc.year_level,
//                 documents: [],
//               };
//             }
//             acc[key].documents.push({
//               ...doc,
//               // Use original_file_name if available, else parse file_name
//               original_file_name:
//                 doc.original_file_name || getGenericFileName(doc.file_name),
//             });
//             return acc;
//           },
//           {}
//         );

//         setFolders(Object.values(grouped));
//       } catch (error: any) {
//         console.error("Error fetching documents:", {
//           message: error.message,
//           status: error.status,
//           response: error.response,
//           stack: error.stack,
//         });
//         toast({
//           title: "Error fetching documents",
//           description:
//             error.message ||
//             "Failed to load documents. Please try again later.",
//           variant: "destructive",
//         });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocuments();
//   }, [user, yearLevel, toast]);

//   const toggleFolder = (folderKey: string) => {
//     setExpandedFolder(expandedFolder === folderKey ? null : folderKey);
//   };

//   const fetchDocument = async (
//     mega_file_id: string,
//     file_url: string | null,
//     file_name: string
//   ) => {
//     try {
//       console.log(
//         `Fetching document with mega_file_id: ${mega_file_id}, file_url: ${file_url}, file_name: ${file_name}`
//       );
//       setLoading(true);
//       const arrayBuffer = await documentApi.downloadDocument(mega_file_id);
//       const uint8Array = new Uint8Array(arrayBuffer);
//       const binaryString = Array.from(uint8Array)
//         .map((byte) => String.fromCharCode(byte))
//         .join("");
//       const base64 = btoa(binaryString);
//       const base64Url = `data:application/pdf;base64,${base64}`;
//       setSelectedDocument(base64Url);
//       // Use generic name for display
//       setSelectedFileName(getGenericFileName(file_name));
//     } catch (error: any) {
//       console.error("Error fetching document:", {
//         message: error.message,
//         status: error.status,
//         response: error.response,
//         stack: error.stack,
//       });
//       toast({
//         title: "Error loading document",
//         description:
//           error.message === "File not found on MEGA"
//             ? "The selected file is not available on Mega.nz. Please try another file or contact support."
//             : error.message || "Failed to load the document. Please try again.",
//         variant: "destructive",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleClosePreview = () => {
//     setSelectedDocument(null);
//     setSelectedFileName(null);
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
//               <FileText className="h-6 w-6 text-primary" />
//               <h1 className="text-xl font-bold">
//                 {yearLevel ? `${yearLevel} Level Questions` : "Questions"}
//               </h1>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="container mx-auto px-4 py-8">
//         <Card className="h-[calc(100vh-8rem)]">
//           <CardHeader>
//             <CardTitle>Questions Folder</CardTitle>
//           </CardHeader>
//           <CardContent className="h-full">
//             {loading ? (
//               <div className="flex items-center justify-center h-full">
//                 <p>Loading documents...</p>
//               </div>
//             ) : folders.length === 0 ? (
//               <div className="flex items-center justify-center h-full">
//                 <p>No documents uploaded yet.</p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 h-full">
//                 <div className="overflow-y-auto">
//                   <h2 className="text-lg font-semibold mb-4">Folders</h2>
//                   <ul className="space-y-2">
//                     {folders.map((folder) => {
//                       const folderKey = `${folder.subject}_${folder.year_level}`;
//                       return (
//                         <li key={folderKey}>
//                           <Button
//                             variant="outline"
//                             className="w-full justify-start"
//                             onClick={() => toggleFolder(folderKey)}
//                           >
//                             <Folder className="h-4 w-4 mr-2" />
//                             {folder.subject} - Level {folder.year_level}
//                           </Button>
//                           {expandedFolder === folderKey && (
//                             <ul className="ml-4 mt-2 space-y-2">
//                               {folder.documents.map((doc) => (
//                                 <li key={doc._id}>
//                                   <Button
//                                     variant="ghost"
//                                     className="w-full justify-start"
//                                     onClick={() =>
//                                       fetchDocument(
//                                         doc.mega_file_id,
//                                         doc.file_url,
//                                         doc.file_name
//                                       )
//                                     }
//                                     disabled={!doc.mega_file_id}
//                                   >
//                                     <FileText className="h-4 w-4 mr-2" />
//                                     {doc.course_name}
//                                   </Button>
//                                 </li>
//                               ))}
//                             </ul>
//                           )}
//                         </li>
//                       );
//                     })}
//                   </ul>
//                 </div>
//                 <div className="h-full">
//                   <h2 className="text-lg font-semibold mb-4">Preview</h2>
//                   <DocumentPreview
//                     document={selectedDocument}
//                     fileName={selectedFileName}
//                     onClose={handleClosePreview}
//                     className="h-[calc(100%-2rem)]"
//                   />
//                 </div>
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       </main>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FileText, ArrowLeft, Folder } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { documentApi } from "@/lib/api";
import DocumentPreview from "./DocumentPreview";

interface MediaDocument {
  _id: string;
  file_name: string;
  file_url: string | null;
  subject: string;
  year_level: number;
  course_name: string; // Changed from difficulty
  created_at: string;
  mega_file_id: string;
  original_file_name?: string; // Optional, if backend supports it
}

interface Folder {
  subject: string;
  year_level: number;
  documents: MediaDocument[];
}

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  organization: string;
  createdAt: string;
}

export default function Questions() {
  const { yearLevel } = useParams<{ yearLevel?: string }>();
  const [folders, setFolders] = useState<Folder[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [expandedFolder, setExpandedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const { user } = useAuth();

  // Utility function to extract generic filename
  const getGenericFileName = (fileName: string): string => {
    // If original_file_name exists, use it
    if (fileName.includes("_")) {
      const parts = fileName.split("_");
      // Remove UUID (first part) and join the rest
      const genericName = parts.slice(1).join("_");
      // Optionally remove .pdf extension
      return genericName.replace(/\.pdf$/, "");
    }
    // Fallback to file_name without extension
    return fileName.replace(/\.pdf$/, "");
  };

  useEffect(() => {
    const fetchDocuments = async () => {
      const token = localStorage.getItem("token");
      if (!user || !token) {
        console.warn("No user or token found. User:", user, "Token:", token);
        toast({
          title: "Authentication Error",
          description: "Please log in to view documents.",
          variant: "destructive",
        });
        return;
      }

      setLoading(true);
      try {
        const response = await documentApi.getDocuments(yearLevel);
        console.log("Documents fetched:", response.documents);

        if (!response?.documents || !Array.isArray(response.documents)) {
          throw new Error(
            "Invalid response structure: documents array not found"
          );
        }

        const grouped = response.documents.reduce(
          (acc: Record<string, Folder>, doc: MediaDocument) => {
            const key = `${doc.subject}_${doc.year_level}`;
            if (!acc[key]) {
              acc[key] = {
                subject: doc.subject,
                year_level: doc.year_level,
                documents: [],
              };
            }
            acc[key].documents.push({
              ...doc,
              // Use original_file_name if available, else parse file_name
              original_file_name:
                doc.original_file_name || getGenericFileName(doc.file_name),
            });
            return acc;
          },
          {}
        );

        setFolders(Object.values(grouped));
      } catch (error: any) {
        console.error("Error fetching documents:", {
          message: error.message,
          status: error.status,
          response: error.response,
          stack: error.stack,
        });
        toast({
          title: "Error fetching documents",
          description:
            error.message ||
            "Failed to load documents. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [user, yearLevel, toast]);

  const toggleFolder = (folderKey: string) => {
    setExpandedFolder(expandedFolder === folderKey ? null : folderKey);
  };

  const fetchDocument = async (
    mega_file_id: string,
    file_url: string | null,
    file_name: string
  ) => {
    try {
      console.log(
        `Fetching document with mega_file_id: ${mega_file_id}, file_url: ${file_url}, file_name: ${file_name}`
      );
      setLoading(true);
      const arrayBuffer = await documentApi.downloadDocument(mega_file_id);
      const uint8Array = new Uint8Array(arrayBuffer);
      const binaryString = Array.from(uint8Array)
        .map((byte) => String.fromCharCode(byte))
        .join("");
      const base64 = btoa(binaryString);
      const base64Url = `data:application/pdf;base64,${base64}`;
      setSelectedDocument(base64Url);
      // Use generic name for display
      setSelectedFileName(getGenericFileName(file_name));
    } catch (error: any) {
      console.error("Error fetching document:", {
        message: error.message,
        status: error.status,
        response: error.response,
        stack: error.stack,
      });
      toast({
        title: "Error loading document",
        description:
          error.message === "File not found on MEGA"
            ? "The selected file is not available on Mega.nz. Please try another file or contact support."
            : error.message || "Failed to load the document. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClosePreview = () => {
    setSelectedDocument(null);
    setSelectedFileName(null);
  };

  const filteredFolders = folders.filter(
    (folder) =>
      folder.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      folder.documents.some((doc) =>
        doc.course_name.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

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
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">
                {yearLevel ? `${yearLevel} Level Questions` : "Questions"}
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="h-[calc(100vh-8rem)]">
          <CardHeader>
            <CardTitle>Questions Folder</CardTitle>
          </CardHeader>
          <CardContent className="h-full">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <p>Loading documents...</p>
              </div>
            ) : folders.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p>No documents uploaded yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 h-full">
                <div className="overflow-y-auto">
                  <div className="mb-4">
                    <Input
                      type="text"
                      placeholder="Search by course or subject..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <h2 className="text-lg font-semibold mb-4">
                    {searchQuery ? "Search Results" : "Folders"}
                  </h2>
                  {filteredFolders.length === 0 && searchQuery ? (
                    <p>No matching documents found.</p>
                  ) : (
                    <ul className="space-y-2">
                      {filteredFolders.map((folder) => {
                        const folderKey = `${folder.subject}_${folder.year_level}`;
                        const filteredDocs = folder.documents.filter((doc) =>
                          doc.course_name
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase())
                        );
                        if (filteredDocs.length === 0 && searchQuery)
                          return null;
                        return (
                          <li key={folderKey}>
                            <Button
                              variant="outline"
                              className="w-full justify-start"
                              onClick={() => toggleFolder(folderKey)}
                            >
                              <Folder className="h-4 w-4 mr-2" />
                              {folder.subject} - Level {folder.year_level}
                            </Button>
                            {expandedFolder === folderKey && (
                              <ul className="ml-4 mt-2 space-y-2">
                                {(searchQuery
                                  ? filteredDocs
                                  : folder.documents
                                ).map((doc) => (
                                  <li key={doc._id}>
                                    <Button
                                      variant="ghost"
                                      className="w-full justify-start"
                                      onClick={() =>
                                        fetchDocument(
                                          doc.mega_file_id,
                                          doc.file_url,
                                          doc.file_name
                                        )
                                      }
                                      disabled={!doc.mega_file_id}
                                    >
                                      <FileText className="h-4 w-4 mr-2" />
                                      {doc.course_name}
                                    </Button>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
                <div className="h-full">
                  <h2 className="text-lg font-semibold mb-4">Preview</h2>
                  <DocumentPreview
                    document={selectedDocument}
                    fileName={selectedFileName}
                    onClose={handleClosePreview}
                    className="h-[calc(100%-2rem)]"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

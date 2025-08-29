// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useCallback } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
// import "pdfjs-dist/web/pdf_viewer.css"; // Import to fix TextLayer and AnnotationLayer warnings
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   ChevronLeft,
//   ChevronRight,
//   ZoomIn,
//   ZoomOut,
//   Download,
//   Maximize2,
//   FileText,
//   Loader2,
//   X,
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// // Set PDF.js worker source
// pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// interface DocumentPreviewProps {
//   document: string | null;
//   fileName?: string;
//   onClose?: () => void;
//   className?: string;
// }

// export default function DocumentPreview({
//   document,
//   fileName,
//   onClose,
//   className,
// }: DocumentPreviewProps) {
//   const [numPages, setNumPages] = useState<number | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [scale, setScale] = useState(1.0);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const onDocumentLoadSuccess = useCallback(
//     ({ numPages }: { numPages: number }) => {
//       setNumPages(numPages);
//       setCurrentPage(1);
//       setIsLoading(false);
//       setError(null);
//     },
//     []
//   );

//   const onDocumentLoadError = useCallback((error: any) => {
//     console.error("PDF load error:", error);
//     setError("Failed to load PDF document");
//     setIsLoading(false);
//   }, []);

//   const goToPrevPage = () => {
//     setCurrentPage((prev) => Math.max(1, prev - 1));
//   };

//   const goToNextPage = () => {
//     setCurrentPage((prev) => Math.min(numPages || 1, prev + 1));
//   };

//   const zoomIn = () => {
//     setScale((prev) => Math.min(3.0, prev + 0.2));
//   };

//   const zoomOut = () => {
//     setScale((prev) => Math.max(0.5, prev - 0.2));
//   };

//   const downloadDocument = () => {
//     if (document) {
//       const link = window.document.createElement("a");
//       link.href = document;
//       link.download = fileName || "document.pdf";
//       link.click();
//     }
//   };

//   if (!document) {
//     return (
//       <Card
//         className={cn(
//           "h-full flex items-center justify-center bg-gradient-subtle",
//           className
//         )}
//       >
//         <CardContent className="text-center py-12">
//           <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
//           <h3 className="text-lg font-medium mb-2">No Document Selected</h3>
//           <p className="text-muted-foreground">
//             Select a document from the folder to preview it here
//           </p>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <Card className={cn("h-full flex flex-col shadow-document", className)}>
//       <CardHeader className="flex-shrink-0 bg-gradient-card border-b">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-3">
//             <FileText className="h-5 w-5 text-primary" />
//             <div>
//               <CardTitle className="text-lg font-semibold">
//                 {fileName || "Document Preview"}
//               </CardTitle>
//               {numPages && (
//                 <div className="flex items-center space-x-2 mt-1">
//                   <Badge variant="secondary" className="text-xs">
//                     Page {currentPage} of {numPages}
//                   </Badge>
//                   <Badge variant="outline" className="text-xs">
//                     {Math.round(scale * 100)}%
//                   </Badge>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex items-center space-x-1">
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={downloadDocument}
//               className="h-8 w-8 p-0"
//             >
//               <Download className="h-4 w-4" />
//             </Button>
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => setScale(1.0)}
//               className="h-8 w-8 p-0"
//             >
//               <Maximize2 className="h-4 w-4" />
//             </Button>
//             {onClose && (
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={onClose}
//                 className="h-8 w-8 p-0"
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             )}
//           </div>
//         </div>
//       </CardHeader>

//       <div className="flex-shrink-0 p-4 bg-muted/30 border-b">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={goToPrevPage}
//               disabled={currentPage <= 1}
//               className="h-8"
//             >
//               <ChevronLeft className="h-4 w-4" />
//               Previous
//             </Button>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={goToNextPage}
//               disabled={currentPage >= (numPages || 1)}
//               className="h-8"
//             >
//               Next
//               <ChevronRight className="h-4 w-4" />
//             </Button>
//           </div>

//           <div className="flex items-center space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={zoomOut}
//               disabled={scale <= 0.5}
//               className="h-8 w-8 p-0"
//             >
//               <ZoomOut className="h-4 w-4" />
//             </Button>
//             <span className="text-sm font-medium min-w-[60px] text-center">
//               {Math.round(scale * 100)}%
//             </span>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={zoomIn}
//               disabled={scale >= 3.0}
//               className="h-8 w-8 p-0"
//             >
//               <ZoomIn className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       <CardContent className="flex-1 overflow-auto p-0">
//         {isLoading && (
//           <div className="flex items-center justify-center h-full">
//             <div className="text-center">
//               <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
//               <p className="text-muted-foreground">Loading document...</p>
//             </div>
//           </div>
//         )}

//         {error && (
//           <div className="flex items-center justify-center h-full">
//             <div className="text-center">
//               <FileText className="h-16 w-16 mx-auto mb-4 text-destructive" />
//               <h3 className="text-lg font-medium mb-2 text-destructive">
//                 Error Loading Document
//               </h3>
//               <p className="text-muted-foreground">{error}</p>
//             </div>
//           </div>
//         )}

//         {!isLoading && !error && (
//           <div className="flex justify-center p-6 bg-muted/20 h-full">
//             <div className="shadow-document rounded-lg overflow-hidden bg-white w-full max-w-4xl">
//               <Document
//                 file={document}
//                 onLoadSuccess={onDocumentLoadSuccess}
//                 onLoadError={onDocumentLoadError}
//                 loading={
//                   <div className="flex items-center justify-center h-96 w-full">
//                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
//                   </div>
//                 }
//               >
//                 <Page
//                   pageNumber={currentPage}
//                   scale={scale}
//                   className="transition-all duration-300 ease-smooth"
//                   width={Math.min(1200, window.innerWidth - 80)} // Responsive width
//                   loading={
//                     <div className="flex items-center justify-center h-96 w-full bg-muted">
//                       <Loader2 className="h-6 w-6 animate-spin text-primary" />
//                     </div>
//                   }
//                 />
//               </Document>
//             </div>
//           </div>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
// import { useState, useCallback, useEffect } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
// import "pdfjs-dist/web/pdf_viewer.css"; // Import to fix TextLayer and AnnotationLayer warnings
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   ChevronLeft,
//   ChevronRight,
//   ZoomIn,
//   ZoomOut,
//   Download,
//   Maximize2,
//   FileText,
//   Loader2,
//   X,
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// // Set PDF.js worker source
// pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// interface DocumentPreviewProps {
//   document: string | null;
//   fileName?: string;
//   onClose?: () => void;
//   className?: string;
// }

// export default function DocumentPreview({
//   document,
//   fileName,
//   onClose,
//   className,
// }: DocumentPreviewProps) {
//   const [numPages, setNumPages] = useState<number | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [scale, setScale] = useState(1.0);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [pageWidth, setPageWidth] = useState(
//     Math.min(1200, window.innerWidth - 80)
//   );

//   useEffect(() => {
//     const handleResize = () => {
//       setPageWidth(Math.min(1200, window.innerWidth - 80));
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const onDocumentLoadSuccess = useCallback(
//     ({ numPages }: { numPages: number }) => {
//       setNumPages(numPages);
//       setCurrentPage(1);
//       setIsLoading(false);
//       setError(null);
//     },
//     []
//   );

//   const onDocumentLoadError = useCallback((error: any) => {
//     console.error("PDF load error:", error);
//     setError("Failed to load PDF document");
//     setIsLoading(false);
//   }, []);

//   const goToPrevPage = () => {
//     setCurrentPage((prev) => Math.max(1, prev - 1));
//   };

//   const goToNextPage = () => {
//     setCurrentPage((prev) => Math.min(numPages || 1, prev + 1));
//   };

//   const zoomIn = () => {
//     setScale((prev) => Math.min(3.0, prev + 0.2));
//   };

//   const zoomOut = () => {
//     setScale((prev) => Math.max(0.5, prev - 0.2));
//   };

//   const downloadDocument = () => {
//     if (document) {
//       const link = window.document.createElement("a");
//       link.href = document;
//       link.download = fileName || "document.pdf";
//       link.click();
//     }
//   };

//   if (!document) {
//     return (
//       <Card
//         className={cn(
//           "h-full flex items-center justify-center bg-gradient-subtle",
//           className
//         )}
//       >
//         <CardContent className="text-center py-12">
//           <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
//           <h3 className="text-lg font-medium mb-2">No Document Selected</h3>
//           <p className="text-muted-foreground">
//             Select a document from the folder to preview it here
//           </p>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <Card className={cn("h-full flex flex-col shadow-document", className)}>
//       <CardHeader className="flex-shrink-0 bg-gradient-card border-b">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-3">
//             <FileText className="h-5 w-5 text-primary" />
//             <div>
//               <CardTitle className="text-lg font-semibold">
//                 {fileName || "Document Preview"}
//               </CardTitle>
//               {numPages && (
//                 <div className="flex items-center space-x-2 mt-1">
//                   <Badge variant="secondary" className="text-xs">
//                     Page {currentPage} of {numPages}
//                   </Badge>
//                   <Badge variant="outline" className="text-xs">
//                     {Math.round(scale * 100)}%
//                   </Badge>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex items-center space-x-1">
//             {/* <Button
//               variant="ghost"
//               size="sm"
//               onClick={downloadDocument}
//               className="h-8 w-8 p-0"
//             >
//               <Download className="h-4 w-4" />
//             </Button> */}
//             <Button
//               variant="ghost"
//               size="sm"
//               onClick={() => setScale(1.0)}
//               className="h-8 w-8 p-0"
//             >
//               <Maximize2 className="h-4 w-4" />
//             </Button>
//             {onClose && (
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 onClick={onClose}
//                 className="h-8 w-8 p-0"
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             )}
//           </div>
//         </div>
//       </CardHeader>

//       <div className="flex-shrink-0 p-4 bg-muted/30 border-b">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={goToPrevPage}
//               disabled={currentPage <= 1}
//               className="h-8"
//             >
//               <ChevronLeft className="h-4 w-4" />
//               Previous
//             </Button>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={goToNextPage}
//               disabled={currentPage >= (numPages || 1)}
//               className="h-8"
//             >
//               Next
//               <ChevronRight className="h-4 w-4" />
//             </Button>
//           </div>

//           <div className="flex items-center space-x-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={zoomOut}
//               disabled={scale <= 0.5}
//               className="h-8 w-8 p-0"
//             >
//               <ZoomOut className="h-4 w-4" />
//             </Button>
//             <span className="text-sm font-medium min-w-[60px] text-center">
//               {Math.round(scale * 100)}%
//             </span>
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={zoomIn}
//               disabled={scale >= 3.0}
//               className="h-8 w-8 p-0"
//             >
//               <ZoomIn className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       <CardContent className="flex-1 overflow-auto p-0">
//         {isLoading && (
//           <div className="flex items-center justify-center h-full">
//             <div className="text-center">
//               <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
//               <p className="text-muted-foreground">Loading document...</p>
//             </div>
//           </div>
//         )}

//         {error && (
//           <div className="flex items-center justify-center h-full">
//             <div className="text-center">
//               <FileText className="h-16 w-16 mx-auto mb-4 text-destructive" />
//               <h3 className="text-lg font-medium mb-2 text-destructive">
//                 Error Loading Document
//               </h3>
//               <p className="text-muted-foreground">{error}</p>
//             </div>
//           </div>
//         )}

//         {!isLoading && !error && (
//           <div className="flex justify-center p-6 bg-muted/20 h-full">
//             <div className="shadow-document rounded-lg overflow-hidden bg-white w-full max-w-4xl">
//               <Document
//                 file={document}
//                 onLoadSuccess={onDocumentLoadSuccess}
//                 onLoadError={onDocumentLoadError}
//                 loading={
//                   <div className="flex items-center justify-center h-96 w-full">
//                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
//                   </div>
//                 }
//               >
//                 {numPages && (
//                   <>
//                     {currentPage > 1 && (
//                       <div style={{ display: "none" }}>
//                         <Page
//                           pageNumber={currentPage - 1}
//                           scale={scale}
//                           width={pageWidth}
//                         />
//                       </div>
//                     )}
//                     <Page
//                       pageNumber={currentPage}
//                       scale={scale}
//                       width={pageWidth}
//                       loading={null}
//                     />
//                     {currentPage < numPages && (
//                       <div style={{ display: "none" }}>
//                         <Page
//                           pageNumber={currentPage + 1}
//                           scale={scale}
//                           width={pageWidth}
//                         />
//                       </div>
//                     )}
//                   </>
//                 )}
//               </Document>
//             </div>
//           </div>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

import { useState, useCallback, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "pdfjs-dist/web/pdf_viewer.css";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  FileText,
  Loader2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface DocumentPreviewProps {
  document: string | null;
  fileName?: string;
  onClose?: () => void;
  className?: string;
}

export default function DocumentPreview({
  document,
  fileName,
  onClose,
  className,
}: DocumentPreviewProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [scale, setScale] = useState(1.0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageWidth, setPageWidth] = useState(
    Math.min(800, window.innerWidth * 0.9)
  );

  useEffect(() => {
    const handleResize = () => {
      setPageWidth(Math.min(800, window.innerWidth * 0.9));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const onDocumentLoadSuccess = useCallback(
    ({ numPages }: { numPages: number }) => {
      setNumPages(numPages);
      setCurrentPage(1);
      setIsLoading(false);
      setError(null);
    },
    []
  );

  const onDocumentLoadError = useCallback((error: any) => {
    console.error("PDF load error:", error);
    setError("Failed to load PDF document");
    setIsLoading(false);
  }, []);

  const goToPrevPage = () => setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(numPages || 1, prev + 1));
  const zoomIn = () => setScale((prev) => Math.min(3.0, prev + 0.2));
  const zoomOut = () => setScale((prev) => Math.max(0.5, prev - 0.2));

  if (!document) {
    return (
      <Card
        className={cn("h-full flex items-center justify-center", className)}
      >
        <CardContent className="text-center py-8">
          <FileText className="h-12 w-12 mx-auto mb-3 text-muted-foreground" />
          <h3 className="text-base font-medium mb-2">No Document Selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a document to preview
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn("h-full flex flex-col", className)}>
      <CardHeader className="flex-shrink-0 bg-gradient-card border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4 text-primary" />
            <div>
              <CardTitle className="text-base font-semibold">
                {fileName || "Document Preview"}
              </CardTitle>
              {numPages && (
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="secondary" className="text-xs">
                    Page {currentPage} of {numPages}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {Math.round(scale * 100)}%
                  </Badge>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" onClick={() => setScale(1.0)}>
              <Maximize2 className="h-4 w-4" />
            </Button>
            {onClose && (
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <div className="flex-shrink-0 p-2 bg-muted/30 border-b">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={goToPrevPage}
              disabled={currentPage <= 1}
              className="h-9 px-3"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="ml-1">Prev</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={goToNextPage}
              disabled={currentPage >= (numPages || 1)}
              className="h-9 px-3"
            >
              <span className="mr-1">Next</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={zoomOut}
              disabled={scale <= 0.5}
              className="h-9 w-9"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium min-w-[50px] text-center">
              {Math.round(scale * 100)}%
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={zoomIn}
              disabled={scale >= 3.0}
              className="h-9 w-9"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <CardContent className="flex-1 overflow-auto p-0">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto mb-3 text-primary" />
              <p className="text-sm text-muted-foreground">
                Loading document...
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <FileText className="h-12 w-12 mx-auto mb-3 text-destructive" />
              <h3 className="text-base font-medium mb-2 text-destructive">
                Error Loading Document
              </h3>
              <p className="text-sm text-muted-foreground">{error}</p>
            </div>
          </div>
        )}
        {!isLoading && !error && (
          <div className="flex justify-center p-4 bg-muted/20 h-full">
            <div className="shadow-sm rounded-lg overflow-hidden bg-white w-full max-w-[800px]">
              <Document
                file={document}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={
                  <Loader2 className="h-6 w-6 animate-spin text-primary" />
                }
              >
                <Page
                  pageNumber={currentPage}
                  scale={scale}
                  width={pageWidth}
                  loading={null}
                />
              </Document>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

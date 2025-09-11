// // app/documents/page.tsx (Admin)
// 'use client';

// import { useState, useEffect } from 'react';
// import { Plus, Download, Trash2 } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Sidebar } from '../components/layout/sidebar';
// import { Header } from '../components/layout/header';
// import { toast } from 'sonner';
// import {
//   getDocuments,
//   uploadDocument,
//   deleteDocument,
//   type Document,
// } from '@/lib/supabase';

// export default function DocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
//   const [newDocumentFile, setNewDocumentFile] = useState<File | null>(null);

//   const fetchDocuments = async () => {
//     setLoading(true);
//     try {
//       const data = await getDocuments();
//       setDocuments(data);
//     } catch (error) {
//       toast.error('Failed to fetch documents.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, []);

//   const handleUpload = async () => {
//     if (!newDocumentFile) {
//       toast.error('Please select a file to upload.');
//       return;
//     }

//     const toastId = toast.loading('Uploading document...'); // <-- Beri ID pada toast loading

//     try {
//       await uploadDocument(newDocumentFile);
//       setUploadDialogOpen(false);
//       setNewDocumentFile(null);
//       toast.success('Document uploaded successfully!', { id: toastId }); // <-- Gunakan ID untuk update
//       await fetchDocuments();
//     } catch (error: any) {
//       toast.error('Upload Failed', {
//         id: toastId, // <-- Gunakan ID untuk update
//         description: error.message,
//       });
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (
//       confirm(
//         'Are you sure you want to delete this document? This action cannot be undone.'
//       )
//     ) {
//       const toastId = toast.loading('Deleting document...'); // <-- Beri ID pada toast loading

//       try {
//         await deleteDocument(id);
//         toast.success('Document deleted successfully.', { id: toastId }); // <-- Gunakan ID untuk update
//         await fetchDocuments();
//       } catch (error: any) {
//         toast.error('Error deleting document', {
//           id: toastId, // <-- Gunakan ID untuk update
//           description: error.message,
//         });
//       }
//     }
//   };

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <Sidebar />
//       <div className='flex-1 p-6'>
//         <Header
//           title='Documents'
//           subtitle='Manage company documents and files'
//         />
//         <Card>
//           <CardHeader>
//             <div className='flex items-center justify-between'>
//               <div>
//                 <CardTitle>Document Library</CardTitle>
//                 <CardDescription>
//                   Manage and organize company documents
//                 </CardDescription>
//               </div>
//               <Dialog
//                 open={uploadDialogOpen}
//                 onOpenChange={setUploadDialogOpen}
//               >
//                 <DialogTrigger asChild>
//                   <Button>
//                     <Plus className='w-4 h-4 mr-2' />
//                     Upload Document
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent>
//                   <DialogHeader>
//                     <DialogTitle>Upload New Document</DialogTitle>
//                     <DialogDescription>
//                       Supported files: PDF, DOCX, XLSX.
//                     </DialogDescription>
//                   </DialogHeader>
//                   <div className='space-y-4'>
//                     <div>
//                       <Label htmlFor='file'>Select File</Label>
//                       <Input
//                         id='file'
//                         type='file'
//                         onChange={(e) =>
//                           setNewDocumentFile(e.target.files?.[0] || null)
//                         }
//                       />
//                     </div>
//                     <Button className='w-full' onClick={handleUpload}>
//                       Upload Document
//                     </Button>
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>File Name</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Size (KB)</TableHead>
//                   <TableHead>Uploaded At</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {loading ? (
//                   <TableRow>
//                     <TableCell colSpan={5} className='text-center'>
//                       Loading documents...
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   documents.map((doc) => (
//                     <TableRow key={doc.id}>
//                       <TableCell className='font-medium'>
//                         {doc.file_name}
//                       </TableCell>
//                       <TableCell>{doc.file_type}</TableCell>
//                       <TableCell>{(doc.file_size / 1024).toFixed(2)}</TableCell>
//                       <TableCell>
//                         {new Date(doc.created_at).toLocaleDateString()}
//                       </TableCell>
//                       <TableCell className='space-x-2'>
//                         <Button variant='outline' size='sm' asChild>
//                           <a
//                             href={doc.url}
//                             target='_blank'
//                             rel='noopener noreferrer'
//                           >
//                             <Download className='w-4 h-4 mr-1' />
//                             Download
//                           </a>
//                         </Button>
//                         <Button
//                           variant='destructive'
//                           size='sm'
//                           onClick={() => handleDelete(doc.id)}
//                         >
//                           <Trash2 className='w-4 h-4 mr-1' />
//                           Delete
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
// // app/documents/page.tsx (Admin)
// 'use client';

// import { useState, useEffect } from 'react';
// import { Plus, Download, Trash2 } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Sidebar } from '../components/layout/sidebar';
// import { Header } from '../components/layout/header';
// import { toast } from 'sonner';
// import {
//   getDocuments,
//   uploadDocument,
//   deleteDocument,
//   type Document,
// } from '@/lib/supabase';
// // -- TAMBAHKAN IMPORT UNTUK SELECT --
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// // Daftar kategori dokumen
// const documentCategories = [
//   'Perjalanan Dinas',
//   'Cuti',
//   'Reimburse',
//   'Kontrak Kerja',
//   'Umum',
// ];

// export default function DocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
//   const [newDocumentFile, setNewDocumentFile] = useState<File | null>(null);
//   // -- TAMBAHKAN STATE UNTUK KATEGORI --
//   const [selectedCategory, setSelectedCategory] = useState('');

//   const fetchDocuments = async () => {
//     setLoading(true);
//     try {
//       const data = await getDocuments();
//       setDocuments(data);
//     } catch (error) {
//       toast.error('Failed to fetch documents.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDocuments();
//   }, []);

//   const handleUpload = async () => {
//     if (!newDocumentFile) {
//       toast.error('Please select a file to upload.');
//       return;
//     }
//     // -- TAMBAHKAN VALIDASI KATEGORI --
//     if (!selectedCategory) {
//       toast.error('Please select a category for the document.');
//       return;
//     }

//     const toastId = toast.loading('Uploading document...');

//     try {
//       // -- KIRIM KATEGORI SAAT UPLOAD --
//       await uploadDocument(newDocumentFile, selectedCategory);
//       setUploadDialogOpen(false);
//       setNewDocumentFile(null);
//       setSelectedCategory(''); // Reset state setelah upload
//       toast.success('Document uploaded successfully!', { id: toastId });
//       await fetchDocuments();
//     } catch (error: any) {
//       toast.error('Upload Failed', {
//         id: toastId,
//         description: error.message,
//       });
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (
//       confirm(
//         'Are you sure you want to delete this document? This action cannot be undone.'
//       )
//     ) {
//       const toastId = toast.loading('Deleting document...');

//       try {
//         await deleteDocument(id);
//         toast.success('Document deleted successfully.', { id: toastId });
//         await fetchDocuments();
//       } catch (error: any) {
//         toast.error('Error deleting document', {
//           id: toastId,
//           description: error.message,
//         });
//       }
//     }
//   };

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <Sidebar />
//       <div className='flex-1 p-6'>
//         <Header
//           title='Documents'
//           subtitle='Manage company documents and files'
//         />
//         <Card>
//           <CardHeader>
//             <div className='flex items-center justify-between'>
//               <div>
//                 <CardTitle>Document Library</CardTitle>
//                 <CardDescription>
//                   Manage and organize company documents
//                 </CardDescription>
//               </div>
//               <Dialog
//                 open={uploadDialogOpen}
//                 onOpenChange={setUploadDialogOpen}
//               >
//                 <DialogTrigger asChild>
//                   <Button>
//                     <Plus className='w-4 h-4 mr-2' />
//                     Upload Document
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent>
//                   <DialogHeader>
//                     <DialogTitle>Upload New Document</DialogTitle>
//                     <DialogDescription>
//                       Select a file and assign a category before uploading.
//                     </DialogDescription>
//                   </DialogHeader>
//                   <div className='space-y-4'>
//                     <div>
//                       <Label htmlFor='file'>Select File</Label>
//                       <Input
//                         id='file'
//                         type='file'
//                         onChange={(e) =>
//                           setNewDocumentFile(e.target.files?.[0] || null)
//                         }
//                       />
//                     </div>
//                     {/* -- TAMBAHKAN SELECT UNTUK KATEGORI -- */}
//                     <div>
//                       <Label htmlFor='category'>Category</Label>
//                       <Select
//                         value={selectedCategory}
//                         onValueChange={setSelectedCategory}
//                       >
//                         <SelectTrigger id='category'>
//                           <SelectValue placeholder='Select a category' />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {documentCategories.map((category) => (
//                             <SelectItem key={category} value={category}>
//                               {category}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <Button className='w-full' onClick={handleUpload}>
//                       Upload Document
//                     </Button>
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>File Name</TableHead>
//                   {/* -- TAMBAHKAN KOLOM KATEGORI DI TABEL -- */}
//                   <TableHead>Category</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Size (KB)</TableHead>
//                   <TableHead>Uploaded At</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {loading ? (
//                   <TableRow>
//                     <TableCell colSpan={6} className='text-center'>
//                       Loading documents...
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   documents.map((doc) => (
//                     <TableRow key={doc.id}>
//                       <TableCell className='font-medium'>
//                         {doc.file_name}
//                       </TableCell>
//                       {/* -- TAMPILKAN DATA KATEGORI -- */}
//                       <TableCell>{doc.category}</TableCell>
//                       <TableCell>{doc.file_type}</TableCell>
//                       <TableCell>{(doc.file_size / 1024).toFixed(2)}</TableCell>
//                       <TableCell>
//                         {new Date(doc.created_at).toLocaleDateString()}
//                       </TableCell>
//                       <TableCell className='space-x-2'>
//                         <Button variant='outline' size='sm' asChild>
//                           <a
//                             href={doc.url}
//                             target='_blank'
//                             rel='noopener noreferrer'
//                           >
//                             <Download className='w-4 h-4 mr-1' />
//                             Download
//                           </a>
//                         </Button>
//                         <Button
//                           variant='destructive'
//                           size='sm'
//                           onClick={() => handleDelete(doc.id)}
//                         >
//                           <Trash2 className='w-4 h-4 mr-1' />
//                           Delete
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 )}
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }


// // app/documents/page.tsx (Admin)
// 'use client';

// import { useState, useEffect } from 'react';
// import { Plus, Download, Trash2, Search } from 'lucide-react'; // Import Search icon
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import { Label } from '@/components/ui/label';
// import { Sidebar } from '../components/layout/sidebar';
// import { Header } from '../components/layout/header';
// import { toast } from 'sonner';
// import {
//   getDocuments,
//   uploadDocument,
//   deleteDocument,
//   type Document,
// } from '@/lib/supabase';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// // PERBARUI: Daftar kategori dokumen sesuai permintaan Anda
// const documentCategories = [
//   'Perjalanan Dinas',
//   'Cuti',
//   'Absensi',
//   'Karyawan Baru',
//   'Sanksi dan Hukuman',
//   'Magang',
//   'Umum', // Tambahkan 'Umum' atau kategori default lainnya
// ];

// export default function DocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
//   const [newDocumentFile, setNewDocumentFile] = useState<File | null>(null);
//   const [selectedCategory, setSelectedCategory] = useState('');
  
//   // TAMBAHKAN: State untuk search dan filter
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('All');

//   const fetchDocuments = async () => {
//     setLoading(true);
//     try {
//       // PERBARUI: Kirim search term dan filter saat mengambil data
//       const data = await getDocuments(categoryFilter, searchTerm);
//       setDocuments(data);
//     } catch (error) {
//       toast.error('Failed to fetch documents.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // PERBARUI: useEffect akan berjalan saat filter atau search term berubah
//   useEffect(() => {
//     // Menambahkan debounce untuk mengurangi jumlah request saat mengetik
//     const handler = setTimeout(() => {
//       fetchDocuments();
//     }, 300); // Tunda request selama 300ms setelah user berhenti mengetik

//     return () => {
//       clearTimeout(handler);
//     };
//   }, [categoryFilter, searchTerm]);

//   const handleUpload = async () => {
//     if (!newDocumentFile) {
//       toast.error('Please select a file to upload.');
//       return;
//     }
//     if (!selectedCategory) {
//       toast.error('Please select a category for the document.');
//       return;
//     }

//     const toastId = toast.loading('Uploading document...');

//     try {
//       await uploadDocument(newDocumentFile, selectedCategory);
//       setUploadDialogOpen(false);
//       setNewDocumentFile(null);
//       setSelectedCategory('');
//       toast.success('Document uploaded successfully!', { id: toastId });
//       await fetchDocuments(); // Muat ulang data setelah upload
//     } catch (error: any) {
//       toast.error('Upload Failed', {
//         id: toastId,
//         description: error.message,
//       });
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (confirm('Are you sure you want to delete this document?')) {
//       const toastId = toast.loading('Deleting document...');

//       try {
//         await deleteDocument(id);
//         toast.success('Document deleted successfully.', { id: toastId });
//         await fetchDocuments(); // Muat ulang data setelah hapus
//       } catch (error: any) {
//         toast.error('Error deleting document', {
//           id: toastId,
//           description: error.message,
//         });
//       }
//     }
//   };

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <Sidebar />
//       <div className='flex-1 p-6'>
//         <Header
//           title='Documents'
//           subtitle='Manage company documents and files'
//         />
//         <Card>
//           <CardHeader>
//             <div className='flex items-center justify-between'>
//               <div>
//                 <CardTitle>Document Library</CardTitle>
//                 <CardDescription>
//                   Manage and organize company documents
//                 </CardDescription>
//               </div>
//               <Dialog
//                 open={uploadDialogOpen}
//                 onOpenChange={setUploadDialogOpen}
//               >
//                 <DialogTrigger asChild>
//                   <Button>
//                     <Plus className='w-4 h-4 mr-2' />
//                     Upload Document
//                   </Button>
//                 </DialogTrigger>
//                 <DialogContent>
//                   <DialogHeader>
//                     <DialogTitle>Upload New Document</DialogTitle>
//                     <DialogDescription>
//                       Select a file and assign a category before uploading.
//                     </DialogDescription>
//                   </DialogHeader>
//                   <div className='space-y-4'>
//                     <div>
//                       <Label htmlFor='file'>Select File</Label>
//                       <Input
//                         id='file'
//                         type='file'
//                         onChange={(e) =>
//                           setNewDocumentFile(e.target.files?.[0] || null)
//                         }
//                       />
//                     </div>
//                     <div>
//                       <Label htmlFor='category'>Category</Label>
//                       <Select
//                         value={selectedCategory}
//                         onValueChange={setSelectedCategory}
//                       >
//                         <SelectTrigger id='category'>
//                           <SelectValue placeholder='Select a category' />
//                         </SelectTrigger>
//                         <SelectContent>
//                           {documentCategories.map((category) => (
//                             <SelectItem key={category} value={category}>
//                               {category}
//                             </SelectItem>
//                           ))}
//                         </SelectContent>
//                       </Select>
//                     </div>
//                     <Button className='w-full' onClick={handleUpload}>
//                       Upload Document
//                     </Button>
//                   </div>
//                 </DialogContent>
//               </Dialog>
//             </div>
//           </CardHeader>
//           <CardContent>
//             {/* TAMBAHKAN: Search Bar dan Filter */}
//             <div className="flex items-center gap-4 mb-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
//                 <Input
//                   placeholder="Search by file name..."
//                   className="pl-10"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>
//               <Select value={categoryFilter} onValueChange={setCategoryFilter}>
//                 <SelectTrigger className="w-[200px]">
//                   <SelectValue placeholder="Filter by category" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="All">All Categories</SelectItem>
//                   {documentCategories.map((category) => (
//                     <SelectItem key={category} value={category}>
//                       {category}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
            
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>File Name</TableHead>
//                   <TableHead>Category</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Size (KB)</TableHead>
//                   <TableHead>Uploaded At</TableHead>
//                   <TableHead>Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {loading ? (
//                   <TableRow>
//                     <TableCell colSpan={6} className='text-center'>
//                       Loading documents...
//                     </TableCell>
//                   </TableRow>
//                 ) : documents.length > 0 ? (
//                   documents.map((doc) => (
//                     <TableRow key={doc.id}>
//                       <TableCell className='font-medium'>
//                         {doc.file_name}
//                       </TableCell>
//                       <TableCell>{doc.category}</TableCell>
//                       <TableCell>{doc.file_type}</TableCell>
//                       <TableCell>{(doc.file_size / 1024).toFixed(2)}</TableCell>
//                       <TableCell>
//                         {new Date(doc.created_at).toLocaleDateString()}
//                       </TableCell>
//                       <TableCell className='space-x-2'>
//                         <Button variant='outline' size='sm' asChild>
//                           <a
//                             href={doc.url}
//                             target='_blank'
//                             rel='noopener noreferrer'
//                           >
//                             <Download className='w-4 h-4 mr-1' />
//                             Download
//                           </a>
//                         </Button>
//                         <Button
//                           variant='destructive'
//                           size='sm'
//                           onClick={() => handleDelete(doc.id)}
//                         >
//                           <Trash2 className='w-4 h-4 mr-1' />
//                           Delete
//                         </Button>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={6} className="text-center">
//                       No documents found.
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

// app/documents/page.tsx (Admin)
'use client';

import { useState, useEffect } from 'react';
import { Plus, Download, Trash2, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Sidebar } from '../components/layout/sidebar';
import { Header } from '../components/layout/header';
import { toast } from 'sonner';
import {
  getDocuments,
  uploadDocument,
  deleteDocument,
  type Document,
} from '@/lib/supabase';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Daftar kategori dokumen
const documentCategories = [
  'Perjalanan Dinas',
  'Cuti',
  'Absensi',
  'Karyawan Baru',
  'Sanksi dan Hukuman',
  'Magang',
  'Umum',
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [newDocumentFile, setNewDocumentFile] = useState<File | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const fetchDocuments = async () => {
    setLoading(true);
    try {
      const data = await getDocuments(categoryFilter, searchTerm);
      setDocuments(data);
    } catch (error) {
      toast.error('Failed to fetch documents.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchDocuments();
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [categoryFilter, searchTerm]);

  const handleUpload = async () => {
    if (!newDocumentFile) {
      toast.error('Please select a file to upload.');
      return;
    }
    if (!selectedCategory) {
      toast.error('Please select a category for the document.');
      return;
    }

    const toastId = toast.loading('Uploading document...');

    try {
      await uploadDocument(newDocumentFile, selectedCategory);
      setUploadDialogOpen(false);
      setNewDocumentFile(null);
      setSelectedCategory('');
      toast.success('Document uploaded successfully!', { id: toastId });
      await fetchDocuments();
    } catch (error: any) {
      toast.error('Upload Failed', {
        id: toastId,
        description: error.message,
      });
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this document?')) {
      const toastId = toast.loading('Deleting document...');

      try {
        await deleteDocument(id);
        toast.success('Document deleted successfully.', { id: toastId });
        await fetchDocuments();
      } catch (error: any) {
        toast.error('Error deleting document', {
          id: toastId,
          description: error.message,
        });
      }
    }
  };

  return (
    <div className='flex min-h-screen bg-gray-50'>
      <Sidebar />
      <div className='flex-1 p-6'>
        <Header
          title='Documents'
          subtitle='Manage company documents and files'
        />
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <div>
                <CardTitle>Document Library</CardTitle>
                <CardDescription>
                  Manage and organize company documents
                </CardDescription>
              </div>
              <Dialog
                open={uploadDialogOpen}
                onOpenChange={setUploadDialogOpen}
              >
                <DialogTrigger asChild>
                  <Button>
                    <Plus className='w-4 h-4 mr-2' />
                    Upload Document
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Upload New Document</DialogTitle>
                    <DialogDescription>
                      Select a file and assign a category before uploading.
                    </DialogDescription>
                  </DialogHeader>
                  <div className='space-y-4'>
                    <div>
                      <Label htmlFor='file'>Select File</Label>
                      <Input
                        id='file'
                        type='file'
                        onChange={(e) =>
                          setNewDocumentFile(e.target.files?.[0] || null)
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor='category'>Category</Label>
                      <Select
                        value={selectedCategory}
                        onValueChange={setSelectedCategory}
                      >
                        <SelectTrigger id='category'>
                          <SelectValue placeholder='Select a category' />
                        </SelectTrigger>
                        <SelectContent>
                          {documentCategories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button className='w-full' onClick={handleUpload}>
                      Upload Document
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Search by file name..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Categories</SelectItem>
                  {documentCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[250px]">File Name</TableHead>
                    <TableHead className="min-w-[150px]">Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size (KB)</TableHead>
                    <TableHead>Uploaded At</TableHead>
                    <TableHead className="min-w-[215px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className='text-center'>
                        Loading documents...
                      </TableCell>
                    </TableRow>
                  ) : documents.length > 0 ? (
                    documents.map((doc) => (
                      <TableRow key={doc.id}>
                        <TableCell className='font-medium whitespace-normal break-words'>
                          {doc.file_name}
                        </TableCell>
                        <TableCell className="whitespace-normal break-words">{doc.category}</TableCell>
                        <TableCell>{doc.file_type}</TableCell>
                        <TableCell>{(doc.file_size / 1024).toFixed(2)}</TableCell>
                        <TableCell>
                          {new Date(doc.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className='space-x-2'>
                          <Button variant='outline' size='sm' asChild>
                            <a
                              href={doc.url}
                              target='_blank'
                              rel='noopener noreferrer'
                            >
                              <Download className='w-4 h-4 mr-1' />
                              Download
                            </a>
                          </Button>
                          <Button
                            variant='destructive'
                            size='sm'
                            onClick={() => handleDelete(doc.id)}
                          >
                            <Trash2 className='w-4 h-4 mr-1' />
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No documents found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

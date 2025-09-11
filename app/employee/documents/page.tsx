// // app/employee/documents/page.tsx (Employee)

// 'use client';

// import { useState, useEffect } from 'react';
// import { FileText, Download } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { EmployeeSidebar } from '../../components/employee/employee-sidebar';
// import { EmployeeHeader } from '../../components/employee/employee-header';
// import { useToast } from '@/app/components/ui/use-toast';
// import { getDocuments, type Document } from '@/lib/supabase';

// export default function EmployeeDocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchDocuments = async () => {
//       setLoading(true);
//       try {
//         const data = await getDocuments();
//         setDocuments(data);
//       } catch (error) {
//         toast({
//           title: 'Error',
//           description: 'Could not fetch documents.',
//           variant: 'destructive',
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchDocuments();
//   }, []);

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <EmployeeSidebar />
//       <div className='flex-1 p-6'>
//         <EmployeeHeader
//           title='Company Documents'
//           subtitle='Access and download company documents and resources'
//         />
//         <Card>
//           <CardHeader>
//             <CardTitle>Document Library</CardTitle>
//             <CardDescription>
//               Browse and download available company documents.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>File Name</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Size (KB)</TableHead>
//                   <TableHead>Uploaded At</TableHead>
//                   <TableHead>Action</TableHead>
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
//                       <TableCell>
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
// app/employee/documents/page.tsx (Employee)

// 'use client';

// import { useState, useEffect } from 'react';
// import { FileText, Download } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { EmployeeSidebar } from '../../components/employee/employee-sidebar';
// import { EmployeeHeader } from '../../components/employee/employee-header';
// import { useToast } from '@/app/components/ui/use-toast';
// import { getDocuments, type Document } from '@/lib/supabase';
// // -- TAMBAHKAN IMPORT UNTUK SELECT --
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';

// // Daftar kategori untuk filter
// const documentCategories = [
//   'All',
//   'Perjalanan Dinas',
//   'Cuti',
//   'Reimburse',
//   'Kontrak Kerja',
//   'Umum',
// ];

// export default function EmployeeDocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   // -- TAMBAHKAN STATE UNTUK FILTER --
//   const [categoryFilter, setCategoryFilter] = useState('All');
//   const { toast } = useToast();

//   useEffect(() => {
//     const fetchDocuments = async () => {
//       setLoading(true);
//       try {
//         // -- KIRIM FILTER KATEGORI SAAT FETCH DATA --
//         const data = await getDocuments(categoryFilter);
//         setDocuments(data);
//       } catch (error) {
//         toast({
//           title: 'Error',
//           description: 'Could not fetch documents.',
//           variant: 'destructive',
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
//     // -- JALANKAN KEMBALI SAAT FILTER BERUBAH --
//     fetchDocuments();
//   }, [categoryFilter, toast]);

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <EmployeeSidebar />
//       <div className='flex-1 p-6'>
//         <EmployeeHeader
//           title='Company Documents'
//           subtitle='Access and download company documents and resources'
//         />
//         <Card>
//           <CardHeader>
//             <div className='flex justify-between items-center'>
//               <div>
//                 <CardTitle>Document Library</CardTitle>
//                 <CardDescription>
//                   Browse and download available company documents.
//                 </CardDescription>
//               </div>
//               {/* -- TAMBAHKAN FILTER SELECT DI SINI -- */}
//               <Select value={categoryFilter} onValueChange={setCategoryFilter}>
//                 <SelectTrigger className='w-[200px]'>
//                   <SelectValue placeholder='Filter by category...' />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {documentCategories.map((category) => (
//                     <SelectItem key={category} value={category}>
//                       {category}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead>File Name</TableHead>
//                   {/* -- TAMBAHKAN KOLOM KATEGORI -- */}
//                   <TableHead>Category</TableHead>
//                   <TableHead>Type</TableHead>
//                   <TableHead>Size (KB)</TableHead>
//                   <TableHead>Uploaded At</TableHead>
//                   <TableHead>Action</TableHead>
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
//                       <TableCell>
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

// // app/employee/documents/page.tsx (Employee)

// 'use client';

// import { useState, useEffect } from 'react';
// import { FileText, Download, Search } from 'lucide-react'; // Import Search icon
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from '@/components/ui/card';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { EmployeeSidebar } from '../../components/employee/employee-sidebar';
// import { EmployeeHeader } from '../../components/employee/employee-header';
// import { useToast } from '@/app/components/ui/use-toast';
// import { getDocuments, type Document } from '@/lib/supabase';
// // -- TAMBAHKAN IMPORT UNTUK SELECT --
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { Input } from '@/components/ui/input'; // Import Input component

// // PERBARUI: Daftar kategori dokumen sesuai permintaan Anda
// const documentCategories = [
//   'All',
//   'Perjalanan Dinas',
//   'Cuti',
//   'Absensi',
//   'Karyawan Baru',
//   'Sanksi dan Hukuman',
//   'Magang',
//   'Umum',
// ];

// export default function EmployeeDocumentsPage() {
//   const [documents, setDocuments] = useState<Document[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [categoryFilter, setCategoryFilter] = useState('All');
//   // TAMBAHKAN: State untuk search term
//   const [searchTerm, setSearchTerm] = useState('');
//   const { toast } = useToast();

//   // PERBARUI: useEffect akan berjalan saat filter atau search term berubah
//   useEffect(() => {
//     const fetchDocuments = async () => {
//       setLoading(true);
//       try {
//         const data = await getDocuments(categoryFilter, searchTerm);
//         setDocuments(data);
//       } catch (error) {
//         toast({
//           title: 'Error',
//           description: 'Could not fetch documents.',
//           variant: 'destructive',
//         });
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     // Menambahkan debounce untuk efisiensi pencarian
//     const handler = setTimeout(() => {
//         fetchDocuments();
//     }, 300); // Tunda request 300ms setelah user berhenti mengetik

//     return () => {
//         clearTimeout(handler);
//     };
//   }, [categoryFilter, searchTerm, toast]);

//   return (
//     <div className='flex min-h-screen bg-gray-50'>
//       <EmployeeSidebar />
//       <div className='flex-1 p-6'>
//         <EmployeeHeader
//           title='Company Documents'
//           subtitle='Access and download company documents and resources'
//         />
//         <Card>
//           <CardHeader>
//             <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
//               <div>
//                 <CardTitle>Document Library</CardTitle>
//                 <CardDescription>
//                   Browse and download available company documents.
//                 </CardDescription>
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             {/* TAMBAHKAN: Search Bar dan Filter */}
//             <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
//               <div className="relative flex-1 w-full">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
//                 <Input
//                   placeholder="Search by file name..."
//                   className="pl-10"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>
//               <Select value={categoryFilter} onValueChange={setCategoryFilter}>
//                 <SelectTrigger className="w-full md:w-[200px]">
//                   <SelectValue placeholder="Filter by category..." />
//                 </SelectTrigger>
//                 <SelectContent>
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
//                   <TableHead>Action</TableHead>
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
//                       <TableCell>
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
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                     <TableRow>
//                         <TableCell colSpan={6} className="text-center">
//                             No documents found for the selected criteria.
//                         </TableCell>
//                     </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

// app/employee/documents/page.tsx (Employee)

'use client';

import { useState, useEffect } from 'react';
import { Download, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EmployeeSidebar } from '../../components/employee/employee-sidebar';
import { EmployeeHeader } from '../../components/employee/employee-header';
import { useToast } from '@/app/components/ui/use-toast';
import { getDocuments, type Document } from '@/lib/supabase';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';

const documentCategories = [
  'All',
  'Perjalanan Dinas',
  'Cuti',
  'Absensi',
  'Karyawan Baru',
  'Sanksi dan Hukuman',
  'Magang',
  'Umum',
];

export default function EmployeeDocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const fetchDocuments = async () => {
      setLoading(true);
      try {
        const data = await getDocuments(categoryFilter, searchTerm);
        setDocuments(data);
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Could not fetch documents.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    };
    
    const handler = setTimeout(() => {
        fetchDocuments();
    }, 300);

    return () => {
        clearTimeout(handler);
    };
  }, [categoryFilter, searchTerm, toast]);

  return (
    <div className='flex min-h-screen bg-gray-50'>
      <EmployeeSidebar />
      <div className='flex-1 p-6'>
        <EmployeeHeader
          title='Company Documents'
          subtitle='Access and download company documents and resources'
        />
        <Card>
          <CardHeader>
            <div className='flex flex-col md:flex-row md:items-center justify-between gap-4'>
              <div>
                <CardTitle>Document Library</CardTitle>
                <CardDescription>
                  Browse and download available company documents.
                </CardDescription>
              </div>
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
                  <SelectValue placeholder="Filter by category..." />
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
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[250px]">File Name</TableHead>
                    <TableHead className="min-w-[150px]">Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Size (KB)</TableHead>
                    <TableHead>Uploaded At</TableHead>
                    <TableHead>Action</TableHead>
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
                        <TableCell>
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
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                      <TableRow>
                          <TableCell colSpan={6} className="text-center">
                              No documents found for the selected criteria.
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

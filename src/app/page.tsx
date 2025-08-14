'use client';
import NavigationPage from "@/components/NavigationPage";
import { useState, useEffect, useRef } from "react";
import dynamic from 'next/dynamic';

/** 
 *  Você precisa usar o dynamic import com ssr: false porque 
 *  o react-pdf depende de APIs específicas do navegador 
 *  (como DOMMatrix, canvas, window) que não existem no servidor Node.js
 **/
const ReactPDF = dynamic(
  () => import('@/components/ReactPDF'),
  { 
    ssr: false,
    loading: () => <p>Loading PDF viewer...</p> 
  }
)

export default function Home() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      return;
    }

    setIsLoading(true);
    setPdfFile(file);

    const url = URL.createObjectURL(file);
    setPdfUrl(url);
    setIsLoading(false);
  };



  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <main>
      <div className="w-screen h-screen flex overflow-hidden bg-blue-100">
        <div className="w-1/2 h-full bg-white p-2 overflow-y-auto">

          <h1 className="text-2xl font-bold mb-6 text-center">Visualizador de PDF</h1>
          <button
            onClick={triggerFileInput}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-200"
          >
            Carregar PDF
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="application/pdf"
            className="hidden"
          />
          <p className="mt-2 text-sm text-gray-500">Selecione um arquivo PDF</p>
        </div>
        <div className="w-1/2 flex  h-full justify-center items-center overflow-y-auto bg-gray-100 p-4 rounded-lg shadow-lg">
        <ReactPDF
          file={pdfFile}
          onNumPagesChange={setTotalPages}
          currentPage={currentPage}
        >
          <NavigationPage
            currentPage={currentPage}
            totalPages={totalPages}
            onPrev={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            onNext={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          />
        </ReactPDF>
        </div>
      </div>
    </main>
  );
}

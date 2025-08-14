'use client'

import { PDFDocumentProxy } from "pdfjs-dist";
import { useState } from "react";
import { Document, Page, pdfjs } from 'react-pdf';

// Configura o worker do pdfjs para funcionar no navegador
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface IFile {
    file: File | null; // Arquivo PDF a ser exibido
    className?: string; // Classe CSS opcional
    children: React.ReactNode; // Elementos filhos (opcional)
    onNumPagesChange?: (numPages: number) => void; // Callback para informar o total de páginas
    currentPage?: number;
}

const ReactPDF: React.FC<IFile> = ({ file, children, className = '', onNumPagesChange, currentPage = 1 }) => {
    const [pageNumber, setPageNumber] = useState<number>(0); // Estado para armazenar o total de páginas

    // Função chamada ao carregar o PDF com sucesso
    const onLoadSuccess = ({ numPages }: PDFDocumentProxy) => {
        setPageNumber(numPages);
        if (onNumPagesChange) {
            onNumPagesChange(numPages); // Informa o pai o total de páginas
        }
    }

    return (
        <div className={` ${className}`}>
            {/* Renderiza o documento PDF */}
            <Document file={file} onLoadSuccess={onLoadSuccess}>
                {children}
                {/* Renderiza a última página do PDF */}
                <Page
                    pageNumber={currentPage}
                    height={800}
                    className=""
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                />
            </Document>
        </div>
    );
}

export default ReactPDF;

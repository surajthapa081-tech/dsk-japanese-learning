import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.2);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  return (
    <div className="text-center">

      {/* Navigation */}
      <div className="flex justify-center items-center gap-4 mb-4">

        <button
          onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
          disabled={pageNumber === 1}
          className="px-4 py-2 rounded bg-red-700 text-white disabled:bg-gray-300"
        >
          ◀ Previous
        </button>

        <span className="font-bold">
          Page {pageNumber} / {numPages || 0}
        </span>

        <button
          onClick={() =>
            setPageNumber((p) => Math.min(numPages, p + 1))
          }
          disabled={pageNumber === numPages}
          className="px-4 py-2 rounded bg-red-700 text-white disabled:bg-gray-300"
        >
          Next ▶
        </button>

      </div>

      {/* Zoom */}
      <div className="flex justify-center gap-3 mb-4">

        <button onClick={() => setScale((s) => Math.max(0.6, s - 0.2))}>
          ➖
        </button>

        <button onClick={() => setScale(1.2)}>
          {Math.round(scale * 100)}%
        </button>

        <button onClick={() => setScale((s) => Math.min(3, s + 0.2))}>
          ➕
        </button>

      </div>

      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
      >
        <Page
          pageNumber={pageNumber}
          scale={scale}
          renderTextLayer={false}
          renderAnnotationLayer={false}
        />
      </Document>

    </div>
  );
}

export default PDFViewer;
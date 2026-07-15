import { Document, Page, pdfjs } from "react-pdf";
import { useState } from "react";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";

function PDFViewer({ file }) {
  const [numPages, setNumPages] = useState(null);
  const [scale, setScale] = useState(1.2);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  function zoomIn() {
    setScale((prev) => Math.min(prev + 0.2, 3));
  }

  function zoomOut() {
    setScale((prev) => Math.max(prev - 0.2, 0.6));
  }

  function resetZoom() {
    setScale(1.2);
  }

  async function toggleFullScreen() {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }

  return (
    <div style={{ textAlign: "center" }}>
      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={zoomOut}
          style={{
            padding: "8px 14px",
            cursor: "pointer",
            borderRadius: "8px",
          }}
        >
          ➖
        </button>

        <button
          onClick={resetZoom}
          style={{
            padding: "8px 14px",
            cursor: "pointer",
            borderRadius: "8px",
            minWidth: "80px",
          }}
        >
          {Math.round(scale * 100)}%
        </button>

        <button
          onClick={zoomIn}
          style={{
            padding: "8px 14px",
            cursor: "pointer",
            borderRadius: "8px",
          }}
        >
          ➕
        </button>

        <button
          onClick={toggleFullScreen}
          style={{
            marginLeft: "20px",
            padding: "8px 18px",
            cursor: "pointer",
            borderRadius: "8px",
            background: "#BC002D",
            color: "white",
            border: "none",
            fontWeight: "bold",
          }}
        >
          ⛶ Full Screen
        </button>
      </div>

      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={(error) => {
          console.error(error);
          alert(error.message);
        }}
      >
        {Array.from(new Array(numPages), (_, index) => (
          <Page
            key={index}
            pageNumber={index + 1}
            scale={scale}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        ))}
      </Document>
    </div>
  );
}

export default PDFViewer;
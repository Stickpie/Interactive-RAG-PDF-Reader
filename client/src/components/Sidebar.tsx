import type { MouseEvent } from "react";
import type { Folder, PdfEntry } from "../types";
import { Button, IconButton } from "./Button";

type SidebarProps = {
  folders: Folder[];
  pdfs: PdfEntry[];
  selectedFolderId: string | null;
  selectedPdfId: string | null;
  onAddFolder: () => void;
  onSelectFolder: (folderId: string) => void;
  onDeleteFolder: (folderId: string) => void;
  onSelectPdf: (pdfId: string) => void;
  onDeletePdf: (pdfId: string) => void;
  onUpload: () => void;
  onClose: () => void;
};

export function Sidebar({
  folders,
  pdfs,
  selectedFolderId,
  selectedPdfId,
  onAddFolder,
  onSelectFolder,
  onDeleteFolder,
  onSelectPdf,
  onDeletePdf,
  onUpload,
  onClose,
}: SidebarProps) {
  return (
    <aside className="sidebar" id="sidebar" aria-label="Document library">
      <div className="sidebar-head">
        <span>Library</span>
        <IconButton id="sidebarCloseBtn" className="sidebar-close-btn" label="Close library" onClick={onClose}>
          ×
        </IconButton>
        <IconButton id="addFolderBtn" label="Add folder" onClick={onAddFolder}>
          +
        </IconButton>
      </div>
      <div id="folderList" className="folder-list-root">
        {folders.map((folder) => {
          const folderPdfs = pdfs.filter((pdf) => pdf.folderId === folder.id);

          function handleOnClickDeleteFolder(event: MouseEvent<HTMLButtonElement>) {
            event.stopPropagation();
            onDeleteFolder(folder.id);
          }

          return (
            <div className="folder-block" key={folder.id}>
              <div
                className={`folder-row${folder.id === selectedFolderId ? " selected-folder" : ""}`}
                onClick={() => onSelectFolder(folder.id)}
              >
                <span className="folder-name">{folder.name}</span>
                {folderPdfs.length === 0 && (
                  <IconButton className="folder-del" label="Delete empty folder" onClick={handleOnClickDeleteFolder}>
                    ×
                  </IconButton>
                )}
              </div>
              <ul className="pdf-list">
                {folderPdfs.map((pdf) => {
                  function handleOnClickDeletePdf(event: MouseEvent<HTMLButtonElement>) {
                    event.stopPropagation();
                    void onDeletePdf(pdf.id);
                  }

                  return (
                    <li
                      key={pdf.id}
                      className={pdf.id === selectedPdfId ? "selected-pdf" : undefined}
                      onClick={() => onSelectPdf(pdf.id)}
                    >
                      <span className="pdf-title">{pdf.displayName}</span>
                      <IconButton className="pdf-del" label="Remove PDF" onClick={handleOnClickDeletePdf}>
                        ×
                      </IconButton>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <Button id="mobileUploadBtn" className="sidebar-upload-btn" onClick={onUpload}>
        + Upload New Document
      </Button>
      <p className="sidebar-close-hint">Tap outside or X to close</p>
    </aside>
  );
}

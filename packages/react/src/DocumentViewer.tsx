import { ChevronLeft, ChevronRight, CircleX, Download, File, FileImage, FileText, ZoomIn, ZoomOut } from '@balxor/icons';
import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Loading } from './Loading';
import { formatFileSize } from './Supporting';
import { cx, useDtId } from './util';

// CMP-066 Document viewer

export interface ViewerFile {
  id: string;
  name: string;
  /** Image, text and pdf are shown. Any other file is offered for download. */
  type: 'image' | 'text' | 'pdf' | 'other';
  /** Address of the file. The product serves it from its own origin, after it has checked the file. */
  src?: string;
  /** The content of a text file. It is shown as plain text and never as HTML. */
  text?: string;
  /** What an image shows. Required for an image that carries information. */
  alt?: string;
  /** In bytes. */
  size?: number;
  /** Such as who added the file and when. */
  detail?: string;
}

export interface DocumentViewerProps {
  /** Names the viewer, such as "Attachments of incident 1042". */
  label: string;
  files: ViewerFile[];
  selectedId?: string;
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  /** Called instead of the download link, for a file that needs a request first. */
  onDownload?: (file: ViewerFile) => void;
}

const ICON = { image: FileImage, text: FileText, pdf: FileText, other: File } as const;
const ZOOMS = [25, 50, 75, 100, 150, 200, 300, 400];

export function DocumentViewer({ label, files, selectedId, defaultSelectedId, onSelect, onDownload }: DocumentViewerProps) {
  const id = useDtId('viewer');
  const [inner, setInner] = useState(defaultSelectedId ?? files[0]?.id);
  const at = Math.max(0, files.findIndex((f) => f.id === (selectedId ?? inner)));
  const file = files[at];
  const select = (i: number) => {
    const next = files[i];
    if (!next) return;
    if (selectedId === undefined) setInner(next.id);
    onSelect?.(next.id);
  };
  if (!file) return null;
  return (
    <section className="dt--viewer" aria-label={label}>
      {files.length > 1 && (
        <ul className="dt--viewer__files" aria-label="Files">
          {files.map((f, i) => {
            const FileIcon = ICON[f.type];
            return (
              <li key={f.id}>
                <button type="button" className="dt--viewer__file" aria-current={i === at ? 'true' : undefined} onClick={() => select(i)}>
                  <FileIcon size={16} aria-hidden />
                  <span className="dt--viewer__file-text">
                    <span className="dt--viewer__file-name">{f.name}</span>
                    {f.size !== undefined && <span className="dt--viewer__file-size">{formatFileSize(f.size)}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <FileView key={file.id} id={id} file={file} at={at} count={files.length} onStep={(by) => select(at + by)} onDownload={onDownload} />
    </section>
  );
}

function FileView({ id, file, at, count, onStep, onDownload }: { id: string; file: ViewerFile; at: number; count: number; onStep: (by: 1 | -1) => void; onDownload?: (file: ViewerFile) => void }) {
  // Null shows the whole image in the width of the viewer.
  const [zoom, setZoom] = useState<number | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>(file.type === 'image' ? 'loading' : 'ready');
  const [natural, setNatural] = useState(0);
  useEffect(() => {
    if (file.type === 'image' && !file.src) setState('error');
  }, [file]);
  const zoomable = file.type === 'image' && state === 'ready';
  const zoomBy = (by: 1 | -1) => {
    const from = zoom ?? 100;
    const next = by > 0 ? ZOOMS.find((z) => z > from) : [...ZOOMS].reverse().find((z) => z < from);
    if (next) setZoom(next);
  };
  const onKey = (e: KeyboardEvent) => {
    if (!zoomable || e.ctrlKey || e.metaKey || e.altKey) return;
    const act = { '+': () => zoomBy(1), '=': () => zoomBy(1), '-': () => zoomBy(-1), '0': () => setZoom(null) }[e.key];
    if (!act) return;
    e.preventDefault();
    act();
  };
  const button = (name: string, Icon: typeof ZoomIn, onClick: () => void, disabled: boolean) => (
    <button type="button" className="dt--viewer__button" aria-label={name} onClick={onClick} disabled={disabled}>
      <Icon size={16} aria-hidden />
    </button>
  );
  const canDownload = !!(onDownload || file.src);
  const download = !canDownload ? null : onDownload ? (
    button(`Download ${file.name}`, Download, () => onDownload(file), false)
  ) : (
    <a className="dt--viewer__button" href={file.src} download={file.name} aria-label={`Download ${file.name}`}>
      <Download size={16} aria-hidden />
    </a>
  );

  let body: ReactNode;
  if (state === 'error')
    body = (
      <div className="dt--viewer__message" role="status">
        <CircleX size={24} aria-hidden className="dt--viewer__error-icon" />
        <p>{file.name} could not be shown.</p>
        <p>{canDownload ? 'Download the file to open it, or try again later.' : 'Try again later.'}</p>
      </div>
    );
  else if (file.type === 'image')
    body = (
      <>
        {state === 'loading' && <Loading description={`Loading ${file.name}`} size="sm" />}
        <img
          src={file.src}
          alt={file.alt ?? file.name}
          hidden={state === 'loading'}
          className={cx('dt--viewer__image', zoom === null && 'dt--viewer__image--fit')}
          style={zoom !== null && natural ? { inlineSize: (natural * zoom) / 100 } : undefined}
          onLoad={(e) => {
            setNatural(e.currentTarget.naturalWidth);
            setState('ready');
          }}
          onError={() => setState('error')}
        />
      </>
    );
  else if (file.type === 'text') body = <pre className="dt--viewer__text">{file.text ?? ''}</pre>;
  else if (file.type === 'pdf' && file.src) body = <iframe src={file.src} title={file.name} className="dt--viewer__pdf" />;
  else
    body = (
      <div className="dt--viewer__message">
        <File size={24} aria-hidden />
        <p>This type of file has no preview.</p>
        {canDownload && <p>Download the file to open it.</p>}
      </div>
    );

  return (
    <div className="dt--viewer__main">
      <div className="dt--viewer__bar">
        <div className="dt--viewer__title">
          <span id={`${id}-name`} className="dt--viewer__name">
            {file.name}
          </span>
          {file.detail && <span className="dt--viewer__detail">{file.detail}</span>}
        </div>
        <div className="dt--viewer__tools">
          {file.type === 'image' && (
            <>
              {button('Zoom out', ZoomOut, () => zoomBy(-1), !zoomable || zoom === ZOOMS[0])}
              <button type="button" className="dt--viewer__button dt--viewer__zoom" aria-label={zoom === null ? 'Fit to width, on' : `Zoom ${zoom}%. Fit to width`} onClick={() => setZoom(null)} disabled={!zoomable}>
                {zoom === null ? 'Fit' : `${zoom}%`}
              </button>
              {button('Zoom in', ZoomIn, () => zoomBy(1), !zoomable || zoom === ZOOMS[ZOOMS.length - 1])}
            </>
          )}
          {download}
          {count > 1 && (
            <>
              {button('Previous file', ChevronLeft, () => onStep(-1), at === 0)}
              <span className="dt--viewer__count">
                {at + 1} of {count}
              </span>
              {button('Next file', ChevronRight, () => onStep(1), at === count - 1)}
            </>
          )}
        </div>
      </div>
      <div className={cx('dt--viewer__body', `dt--viewer__body--${file.type}`)} role="region" aria-labelledby={`${id}-name`} aria-busy={state === 'loading' || undefined} tabIndex={0} onKeyDown={onKey}>
        {body}
      </div>
    </div>
  );
}

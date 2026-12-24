import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconArrowsMaximize, IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react';

// The browser's own dialog: Esc closes it and focus returns to the button that opened it. Left and Right
// go through the page's pictures. Placed at the end of the page, since a dialog cannot be inside a paragraph.
function Viewer({ images, start, onClose }) {
  const dialog = useRef(null);
  const [at, setAt] = useState(start);
  useEffect(() => dialog.current.showModal(), []);

  const move = (by) => setAt((from) => (from + by + images.length) % images.length);
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  };
  const many = images.length > 1;
  return createPortal(
    <dialog
      ref={dialog}
      className="dx-viewer"
      aria-label="Picture"
      onKeyDown={onKeyDown}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <button type="button" className="dx-viewer-button dx-viewer-close" aria-label="Close" onClick={() => dialog.current.close()}><IconX size={18} aria-hidden /></button>
      <img src={images[at].currentSrc || images[at].src} alt={images[at].alt} />
      <div className="dx-viewer-bar">
        {many && <button type="button" className="dx-viewer-button" aria-label="Previous picture" onClick={() => move(-1)}><IconChevronLeft size={18} aria-hidden /></button>}
        <span role="status">{images[at].alt} <small>Image {at + 1} of {images.length}</small></span>
        {many && <button type="button" className="dx-viewer-button" aria-label="Next picture" onClick={() => move(1)}><IconChevronRight size={18} aria-hidden /></button>}
      </div>
    </dialog>,
    document.body,
  );
}

// A picture in a guide, framed, with a button that shows it full size.
export default function MDXImg({ alt, ...props }) {
  const frame = useRef(null);
  const button = useRef(null);
  const [shown, setShown] = useState(null);

  const open = () => {
    const images = [...(frame.current.closest('.markdown') ?? document).querySelectorAll('.dx-shot > img')];
    setShown({ images, start: images.indexOf(frame.current.querySelector('img')) });
  };
  const close = () => {
    setShown(null);
    button.current?.focus();
  };
  return (
    <span className="dx-shot" ref={frame}>
      <img alt={alt} {...props} />
      <button ref={button} type="button" className="dx-shot-open" aria-label={alt ? `View larger: ${alt}` : 'View larger'} onClick={open}>
        <IconArrowsMaximize size={16} aria-hidden />
      </button>
      {shown && <Viewer {...shown} onClose={close} />}
    </span>
  );
}

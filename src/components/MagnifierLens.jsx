import { useEffect, useRef } from 'react';

function MagnifierLens({
    isActive,
    viewerRef,
    lensPos,
    onDragLens,
    currentInstanceIndex,
    zoomFactor = 2,
    lensSize = 200
}) {
    const lensCanvasRef = useRef(null);
    const isDraggingLensRef = useRef(false);
    const dragOffsetRef = useRef({ x: 0, y: 0 });

    // Redraw magnified patch whenever lens moves OR the active slice changes
    useEffect(() => {
        if (!isActive || !lensPos || !viewerRef.current || !lensCanvasRef.current) return;

        const sourceCanvas = viewerRef.current.querySelector('canvas');
        if (!sourceCanvas) return;

        const lensCanvas = lensCanvasRef.current;
        const ctx = lensCanvas.getContext('2d');

        const rect = sourceCanvas.getBoundingClientRect();
        const scaleX = sourceCanvas.width / rect.width;
        const scaleY = sourceCanvas.height / rect.height;

        const sourceX = lensPos.x * scaleX;
        const sourceY = lensPos.y * scaleY;
        const sampleSize = (lensSize / zoomFactor) * scaleX;

        ctx.clearRect(0, 0, lensSize, lensSize);
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, lensSize, lensSize);

        ctx.drawImage(sourceCanvas, sourceX - sampleSize / 2, sourceY - sampleSize / 2, sampleSize, sampleSize, 0, 0, lensSize, lensSize );
    }, [isActive, lensPos, viewerRef, currentInstanceIndex, zoomFactor, lensSize]);

    // Global mouse move/up listeners while dragging the square lens
    useEffect(() => {
        if (!isActive) return;

        const handleWindowMouseMove = (e) => {
            if (!isDraggingLensRef.current || !viewerRef.current) return;

            const rect = viewerRef.current.getBoundingClientRect();
            const newX = Math.max(0, Math.min(rect.width, e.clientX - rect.left - dragOffsetRef.current.x));
            const newY = Math.max(0, Math.min(rect.height, e.clientY - rect.top - dragOffsetRef.current.y));

            onDragLens({ x: newX, y: newY });
        };

        const handleWindowMouseUp = () => {
            isDraggingLensRef.current = false;
        };

        window.addEventListener('mousemove', handleWindowMouseMove);
        window.addEventListener('mouseup', handleWindowMouseUp);

        return () => {
            window.removeEventListener('mousemove', handleWindowMouseMove);
            window.removeEventListener('mouseup', handleWindowMouseUp);
        };
    }, [isActive, viewerRef, onDragLens]);

    if (!isActive || !lensPos) return null;

    const handleLensMouseDown = (e) => {
        e.stopPropagation(); // Prevents dragging the background X-ray at the same time
        isDraggingLensRef.current = true;
        dragOffsetRef.current = {
            x: e.clientX - (viewerRef.current.getBoundingClientRect().left + lensPos.x),
            y: e.clientY - (viewerRef.current.getBoundingClientRect().top + lensPos.y)
        };
    };

    return (
        <canvas
            ref={lensCanvasRef}
            width={lensSize}
            height={lensSize}
            className="magnifier-lens"
            onMouseDown={handleLensMouseDown}
            style={{
                left: `${lensPos.x - lensSize / 2}px`,
                top: `${lensPos.y - lensSize / 2}px`
            }}
        />
    );
}

export default MagnifierLens;
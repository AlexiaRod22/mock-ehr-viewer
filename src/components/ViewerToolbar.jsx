function ViewerToolbar({currentInstanceIndex, totalInstances, isPlaying, onTogglePlay,
    onFirst, onPrev, onNext, onLast, onZoomIn, onZoomOut, onRotate, onFlip, onReset }) {

    const hasMultiple = totalInstances > 1;
    const hasImage = totalInstances > 0;

    return (
        <div className="viewer-toolbar">
            {/* Navigation for images/slices*/}
            <span className="slice-counter">
                {hasImage ? `Slice: ${currentInstanceIndex + 1}/${totalInstances}` : 'Slice: 0/0'}
            </span>

            <button type="button" onClick={onFirst} disabled={!hasMultiple}>
                <i className="fas fa-fast-backward"></i>
            </button>

            <button type="button" onClick={onPrev} disabled={!hasMultiple}>
                <i className="fas fa-step-backward"></i>
            </button>

            <button type="button" onClick={onTogglePlay} disabled={!hasMultiple}>
                <i className={`fas ${isPlaying? 'fa-stop' : 'fa-play'}`}></i>
            </button>

            <button type="button" onClick={onNext} disabled={!hasMultiple}>
                <i className="fas fa-step-forward"></i>
            </button>

            <button type="button" onClick={onLast} disabled={!hasMultiple} title="Last Slice">
                <i className="fas fa-fast-forward"></i>
            </button>

            {/* Viewport Manipulation */}
            <button type="button" onClick={onZoomIn} disabled={!hasImage}>
                <i className="fas fa-search-plus"></i> Zoom In
            </button>

            <button type="button" onClick={onZoomOut} disabled={!hasImage}>
                <i className="fas fa-search-minus"></i> Zoom Out
            </button>

            <button type="button" onClick={onRotate} disabled={!hasImage}>
                <i className="fas fa-redo"></i> Rotate
            </button>

            <button type="button" onClick={onFlip} disabled={!hasImage}>
                <i className="fas fa-arrows-alt-h"></i> Flip
            </button>

            <button type="button" onClick={onReset} disabled={!hasImage}>
                <i className="fas fa-sync-alt"></i> Reset
            </button>
        </div>
    );
}

export default ViewerToolbar;
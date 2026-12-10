import {useRef, useState, useEffect} from 'react';

function ViewerToolbar({selectedSeriesIndex, currentInstanceIndex, totalInstances, isPlaying, onTogglePlay,
    onFirst, onPrev, onNext, onLast, onZoomIn, onZoomOut, onToggleMagnifier, isMagnifierActive, onRotate, onFlip,
    onBrightnessUp, onBrightnessDown, onSelectPreset, onInvert, onSelectColormap, onReset }) {
    
    const hasMultiple = totalInstances > 1;
    const hasImage = totalInstances > 0;
    
    const [presetSelected, setPresetSelected] = useState('Default');
    const [lutSelected, setLutSelected] = useState('Grayscale');

    const presetDropdownRef = useRef(null);
    const lutDropdownRef = useRef(null);

    const presetOptions = ['Default', 'Lung', 'Brain', 'Stroke', 'Subdural', 'Bone', 'Soft Tissue', 'Abdomen', 'Mediastinum' ];
    const lutOptions = [
        { label: 'Grayscale', id: 'gray' },
        { label: 'Hot Iron (Thermal)', id: 'hotIron' },
        { label: 'Jet (Thermal)', id: 'jet' },
        { label: 'PET', id: 'pet' },
        { label: 'HSV', id: 'hsv' },
        { label: 'Spectral', id: 'spectral' }
    ];  

    useEffect(() => {
        setPresetSelected('Default');
        setLutSelected('Grayscale');
    }, [selectedSeriesIndex]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (presetDropdownRef.current && !presetDropdownRef.current.contains(event.target)) {
                presetDropdownRef.current.open = false;
            }
            if (lutDropdownRef.current && !lutDropdownRef.current.contains(event.target)) {
                lutDropdownRef.current.open = false;
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handlePresetClick = (presetName) => {
        onSelectPreset(presetName);
        if (presetDropdownRef.current) {
            presetDropdownRef.current.open = false;
        }
        setPresetSelected(presetName);
    };

    const handleLutClick = (lut) => {
        onSelectColormap(lut.id);
        if(lutDropdownRef.current){
            lutDropdownRef.current.open = false;
        }
        setLutSelected(lut.label)
    }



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

            <button type="button" onClick={onToggleMagnifier} disabled={!hasImage} style={isMagnifierActive ? { backgroundColor: 'var(--oh-blue-hover)' } : undefined}
            >
                <i className="fas fa-search"></i> Magnifier
            </button>

            <button type="button" onClick={onRotate} disabled={!hasImage}>
                <i className="fas fa-redo"></i> Rotate
            </button>

            <button type="button" onClick={onFlip} disabled={!hasImage}>
                <i className="fas fa-arrows-alt-h"></i> Flip
            </button>

            <button type="button" onClick={onBrightnessDown} disabled={!hasImage}>
                <i className="fas fa-sun"></i> -
            </button>

            <button type="button" onClick={onBrightnessUp} disabled={!hasImage}>
                <i className="fas fa-sun"></i> +
            </button>

            {/*Body part preset Dropdown */}
            {hasImage && (
                <div className = "dropdown">
                    <details ref={presetDropdownRef}>
                        <summary className="btn btn-primary dropdown-toggle" style={{ padding: '0.4rem 0.85rem', fontSize: '0.9rem' }}>
                            <i className="fas fa-sliders-h"></i> 
                            {' '}{presetSelected}
                        </summary>

                        <ul className="oh-menu-list dropdown-text text-body dropdown-menu show">
                            {presetOptions.map((name, index) => (
                                    <li key={index}>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => handlePresetClick(name)}
                                        >
                                            {name}
                                        </button>
                                    </li>
                                ))}
                            
                        </ul>
                    </details>
                </div>
            )}


            {/*LUT colors dropdown */}
            {hasImage && (
                <div className="dropdown">
                    <details ref={lutDropdownRef}>
                        <summary className="btn btn-primary dropdown-toggle" style={{ padding: '0.4rem 0.85rem', fontSize: '0.9rem' }}>
                            <i className="fas fa-palette"></i>
                            {' '}{lutSelected}
                        </summary>

                        <ul className="oh-menu-list dropdown-text text-body dropdown-menu show">
                            {lutOptions.map((lut) => (
                                <li key={lut.id}>
                                    <button
                                        type="button"
                                        className="dropdown-item"
                                        onClick={() => handleLutClick(lut)}
                                    >
                                        {lut.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </details>
                </div>
            )}

            <button type="button" onClick={onInvert} disabled={!hasImage}>
                <i className="fas fa-adjust"></i> Invert
            </button>

            <button type="button" onClick={() => {onReset(); setPresetSelected('Default'); setLutSelected('Grayscale')}} disabled={!hasImage}>
                <i className="fas fa-sync-alt"></i> Reset
            </button>
        </div>
    );
}

export default ViewerToolbar;
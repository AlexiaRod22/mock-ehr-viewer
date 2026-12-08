import {useState, useRef, useEffect} from 'react';

import PatientCard from './PatientCard';
import {formatDate} from '../utils/dateUtils';

import { cornerstone } from '../utils/cornerstoneSetup';
import { getMappedStudy } from '../services/orthancService';

function ImagingViewerPage({ patient, study, setCurrentPage }) {

    const [orthancStudy, setOrthancStudy] = useState(null);
    const [selectedSeriesIndex, setSelectedSeriesIndex] = useState(0);
    const [currentInstanceIndex, setCurrentInstanceIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    const viewerRef = useRef(null);
    const dropdownRef = useRef(null);

    //get the study and load it + first of the series (redo anytime study is changed)
    useEffect(() => {
        const element = viewerRef.current;

        if (!element) return;

        cornerstone.enable(element);

        async function loadStudy(){
            try{
                setLoading(true);
                setErrorMsg('');

                const mappedStudy = await getMappedStudy(study?.orthancStudyId);

                if(!mappedStudy || mappedStudy.series.length === 0){
                    setErrorMsg('No DICOM series found');
                } else{
                    setOrthancStudy(mappedStudy);
                    setSelectedSeriesIndex(0);
                    setCurrentInstanceIndex(0);
                }

            }catch (error){
                console.error('Failed to load orthanc study:', error);
                setErrorMsg('Unable to connect to orthanc server.');

            }finally{
                setLoading(false);
            }
        }

        loadStudy();

        return() => {
            cornerstone.disable(element);
        };
        
    },[study]);

    const currentSeries = orthancStudy?.series?.[selectedSeriesIndex] || null;
    const totalInstances = currentSeries?.imageIds?.length || 0;
        
    //Loads the series + selected instance (runs anytime new series selected or instance changes)
    useEffect(() => {
        const element = viewerRef.current;

        const activeImageId = currentSeries?.imageIds?.[currentInstanceIndex];

        if (!element || !activeImageId) return;

        
        cornerstone.loadImage(activeImageId).then((image) => {
                cornerstone.displayImage(element, image);
            })
            .catch((error) => {
                console.error('Failed to render DICOM image:', error);
                setErrorMsg('Error rendering DICOM image.');
            });
    }, [currentSeries, currentInstanceIndex]);    



    //Navigation Handlers for Instances
    const firstInstance = () => {
        if(totalInstances <= 1) return;
        setIsPlaying(false);
        setCurrentInstanceIndex(0);
    };

    const handlePrevInstance = () => {
        if(totalInstances <= 1) return;
        setIsPlaying(false);
        setCurrentInstanceIndex((index) => (index > 0? index-1: totalInstances - 1));
    };

    const handleNextInstance = () => {
        if(totalInstances <= 1) return;
        setIsPlaying(false);
        setCurrentInstanceIndex((index) => ((index + 1) % totalInstances));
    };

    const lastInstance = () => {
        if(totalInstances <= 1) return;
        setIsPlaying(false);
        setCurrentInstanceIndex(totalInstances - 1);
    };

    //For the wheel scroll 
    useEffect(() => {
        const element = viewerRef.current;
        if(!element || totalInstances <=1) return;

        const onWheel = (e) => {
            e.preventDefault(); //stops browsers auto scroll on the page so it only works on the image box
            setIsPlaying(false);

            if(e.deltaY > 0){
                handleNextInstance();
            }else{
                handlePrevInstance();
            }
        };

        element.addEventListener('wheel', onWheel, {passive: false});

        return () =>{
            element.removeEventListener('wheel', onWheel);
        };
    }, [totalInstances]);

    //For play/pause button
    useEffect(() => {
        if(!isPlaying || totalInstances <=1) return;
        
        const intervalId = setInterval(() => {
            setCurrentInstanceIndex((index) => ((index + 1) % totalInstances))
        }, 50);
        return () => clearInterval(intervalId);
    }, [isPlaying, totalInstances]);

    //Zooming in/out + reset display
    const handleZoom  = (scaleDelta) => {
        const element = viewerRef.current;
        if(!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.scale = Math.max(0.2, viewport.scale + scaleDelta); //so it doesn't go into negatives
        cornerstone.setViewport(element, viewport);
    };

    const handleResetView = () => {
        const element = viewerRef.current;
        if(!element || totalInstances === 0) return;

        setIsPlaying(false);
        cornerstone.reset(element);
    };

    //Rotation + horizontal flip
    const handleRotation = () =>{
        const element = viewerRef.current;
        if(!element || totalInstances ===0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.rotation = (viewport.rotation + 90) %360;
        cornerstone.setViewport(element, viewport);
    };

    const handleHorizontalFlip = () => {
        const element = viewerRef.current;
        if(!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.hflip = !viewport.hflip;
        cornerstone.setViewport(element, viewport);
    };

    return (
        <div className="detail-page">
            <button onClick={() => setCurrentPage('dics')}>
                ← Back to DICS
            </button>

            <h2>Diagnostic Imaging Viewer</h2>

            {patient && (
                <PatientCard patient = {patient}/>
            )}

            <div className="detail-card" style={{ marginBottom: '1.5rem' }}>
                <h3>{study?.description}</h3>

                <p>
                    <strong>Modality:</strong> {currentSeries?.modality || study?.modality}
                </p>

                <p>
                    <strong>Date:</strong> {formatDate(study?.studyDate)}
                </p>

                 <div className="d-flex flex-row align-items-center gap-2">
                    <p className="mb-0">
                        <strong>Current Series:</strong>
                    </p>

                    {!currentSeries && (
                        <span>Loading...</span>
                    )}

                    {currentSeries && orthancStudy?.series?.length === 1 && (
                        <span>
                            Series {currentSeries.seriesNumber} - {currentSeries.description}
                        </span>
                    )}

                    {currentSeries && orthancStudy?.series?.length > 1 && (
                        <div className="dropdown">
                            <details ref={dropdownRef}>
                                <summary className="series-dropdown-trigger">
                                    <span>
                                        Series {currentSeries.seriesNumber} - {currentSeries.description}
                                    </span>
                                    <span className="series-dropdown-arrow">▼</span>
                                </summary>

                                <ul className="oh-menu-list dropdown-text text-body dropdown-menu show">
                                    {orthancStudy.series.map((series, index) => (
                                        <li key={series.id}>
                                            <button
                                                type="button"
                                                className="dropdown-item"
                                                onClick={() => {
                                                    setSelectedSeriesIndex(index);
                                                    setCurrentInstanceIndex(0);
                                                    setIsPlaying(false);
                                                    if (viewerRef.current) {
                                                        cornerstone.reset(viewerRef.current);
                                                    }
                                                    if (dropdownRef.current) {
                                                        dropdownRef.current.open = false;
                                                    }
                                                }}
                                            >
                                                Series {series.seriesNumber} - {series.description}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </details>
                        </div>
                    )}
                </div>
            </div>

            {/*handles the actual diagnotic imaging */}
            <div className="detail-card">
                {/*Navigation toolbar */}
                <div className = "viewer-toolbar"> 

                    <button
                        type="button"
                        onClick={() => handleZoom(0.25)}
                        disabled={totalInstances === 0}
                    >
                        <i className = "fas fa-search-plus"></i>
                        {' '}Zoom In
                    </button>
                    
                    <button
                        type="button"
                        onClick={() => handleZoom(-0.25)}
                        disabled={totalInstances === 0}
                    >
                        <i className = "fas fa-search-minus"></i>
                        {' '}Zoom Out
                    </button>

                    <button
                        type="button"
                        onClick={handleRotation}
                        disabled={totalInstances === 0}
                    >
                        <i className="fas fa-redo"></i>
                        {' '}Rotate
                    </button>

                    <button
                        type="button"
                        onClick={handleHorizontalFlip}
                        disabled={totalInstances === 0}
                    >
                        <i className="fas fa-arrows-alt-h"></i>
                        {' '}Flip
                    </button>

                    <button
                        type="button"
                        onClick={handleResetView}
                        disabled={totalInstances === 0}
                    >
                        <i className = "fas fa-sync-alt"></i>
                        {' '}Reset
                    </button>
                    <button
                        type = "button"
                        onClick = {firstInstance}
                        disabled = {totalInstances <=1}
                    >
                        <i className = "fas fa-fast-backward"></i>
                    </button>

                    <button
                        type = "button"
                        onClick = {handlePrevInstance}
                        disabled = {totalInstances <= 1}
                    >
                        <i className = "fas fa-step-backward"></i>
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        disabled={totalInstances <= 1}
                    >
                        <i className = "fas fa-play"></i>
                    </button>
                    <button
                        type="button"
                        onClick={() => setIsPlaying(false)}
                        disabled={totalInstances <= 1}
                    >
                        <i className = "fas fa-stop"></i>
                    </button>
                    

                    <button
                        type = "button"
                        onClick = {handleNextInstance}
                        disabled = {totalInstances <=1}
                    >
                        <i className = "fas fa-step-forward"></i>
                    </button>

                    <button
                        type = "button"
                        onClick = {lastInstance}
                        disabled = {totalInstances <=1}
                    >
                        <i className = "fas fa-fast-forward"></i>
                    </button>

                    <span className="slice-counter">
                        {`Slice: ${currentInstanceIndex + 1}/${totalInstances}`}
                    </span>

                    
                </div>
                {loading &&(
                    <p> Loading study from orthanc... </p>
                )}
                {errorMsg &&(
                    <p>{errorMsg}</p>
                )}

                {/*Where scans will show up*/}
                <div 
                    ref = {viewerRef}
                    className = "image-box"
                    style = {{cursor: totalInstances > 1 ? 'ns-resize' : 'default'}}
                />
            </div>
        </div>
    );
}

export default ImagingViewerPage;
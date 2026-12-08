import {useState, useRef, useEffect} from 'react';

import PatientCard from './PatientCard';
import StudyHeaderCard from './StudyHeaderCard';
import ViewerToolbar from './ViewerToolbar';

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

        return () => {cornerstone.disable(element); };
        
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

        return () => element.removeEventListener('wheel', onWheel);
    }, [totalInstances]);

    //For play/pause button
    useEffect(() => {
        if(!isPlaying || totalInstances <=1) return;
        
        const intervalId = setInterval(() => {
            setCurrentInstanceIndex((index) => ((index + 1) % totalInstances))
        }, 50);
        return () => clearInterval(intervalId);
    }, [isPlaying, totalInstances]);

    //To handle when Series Change
    const handleSelectSeries = (index) =>{
        handleResetView();
        setSelectedSeriesIndex(index);
        setCurrentInstanceIndex(0);
    };

    //Navigation Handlers for Instances
    const handleFirstInstance = () => {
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

    const handleLastInstance = () => {
        if(totalInstances <= 1) return;
        setIsPlaying(false);
        setCurrentInstanceIndex(totalInstances - 1);
    };

    //Viewport handlers
    const handleZoom  = (scaleDelta) => {
        const element = viewerRef.current;
        if(!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.scale = Math.max(0.2, viewport.scale + scaleDelta); //so it doesn't go into negatives
        cornerstone.setViewport(element, viewport);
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

    //For colour (brightness, body part contrast, and thermal heat)
    const handleBrightness = (delta) => {
        const element = viewerRef.current;
        if (!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.voi.windowCenter += delta;
        cornerstone.setViewport(element, viewport);
    };

    const handlePresets = (presetName) => {
        const element = viewerRef.current;
        if (!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);

        if (presetName === 'Default') {
            const resetViewport = cornerstone.getViewport(element);
            resetViewport.voi.windowCenter = 50;
            resetViewport.voi.windowWidth = 500;
            resetViewport.colormap = 'gray';
            resetViewport.invert = false;

            cornerstone.setViewport(element, resetViewport);
            return;
        }

        const presets = {
            Lung: { windowWidth: 1500, windowCenter: -600 },
            Brain: { windowWidth: 80, windowCenter: 40 },
            Bone: { windowWidth: 2000, windowCenter: 300 },
            "Soft Tissue": { windowWidth: 400, windowCenter: 40 }
        };

        const selected = presets[presetName];
        if (!selected) return;

        viewport.voi.windowWidth = selected.windowWidth;
        viewport.voi.windowCenter = selected.windowCenter;
        cornerstone.setViewport(element, viewport);
    };

    const handleInvert = () =>{
        const element = viewerRef.current;
        if (!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.invert = !viewport.invert;
        cornerstone.setViewport(element, viewport);
    };

    const handleThermal = () => {
        const element = viewerRef.current;
        if (!element || totalInstances === 0) return;

        const viewport = cornerstone.getViewport(element);
        viewport.colormap = viewport.colormap === 'hotIron' ? 'gray' : 'hotIron';
        cornerstone.setViewport(element, viewport);
    };


    const handleResetView = () => {
        const element = viewerRef.current;
        if(!element || totalInstances === 0) return;

        setIsPlaying(false);
        cornerstone.reset(element);
        handlePresets('Default');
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

            <StudyHeaderCard
                study = {study}
                orthancStudy = {orthancStudy}
                currentSeries = {currentSeries}
                handleSelectSeries = {handleSelectSeries}
            />

            <div className="detail-card">
                <ViewerToolbar
                    currentInstanceIndex = {currentInstanceIndex}
                    totalInstances = {totalInstances}
                    isPlaying = {isPlaying}
                    onTogglePlay = {() => setIsPlaying((current) => !current)}
                    onFirst = {handleFirstInstance}
                    onPrev = {handlePrevInstance}
                    onNext={handleNextInstance}
                    onLast={handleLastInstance}
                    onZoomIn={() => handleZoom(0.25)}
                    onZoomOut={() => handleZoom(-0.25)}
                    onRotate={handleRotation}
                    onFlip={handleHorizontalFlip}
                    onBrightnessUp = {() => handleBrightness(-40)}
                    onBrightnessDown={() => handleBrightness(40)}
                    onSelectPreset={handlePresets}
                    onInvert = {handleInvert}
                    onThermal={handleThermal}
                    onReset={handleResetView}
                />
                {loading && <p> Loading study from orthanc... </p>}
                {errorMsg && <p>{errorMsg}</p>}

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
"use client"

import React , { useEffect, useCallback, useState } from 'react';
import { APIProvider, Map, useMap,AdvancedMarker } from '@vis.gl/react-google-maps';
import {MapCameraChangedEvent, MapCameraProps} from '@vis.gl/react-google-maps';

const INITIAL_CAMERA = {
  center: {lat: 40.7, lng: -74},
  zoom: 12
};

const ControlledMap = () => {
  
	const [cameraProps, setCameraProps] = useState<MapCameraProps>(INITIAL_CAMERA);

  
	const handleCameraChange = useCallback((ev: MapCameraChangedEvent) =>
		setCameraProps(ev.detail)
	, [setCameraProps]);

  useEffect(() => {
	console.log(cameraProps)
  }, [cameraProps]);


  return <Map {...cameraProps} onCameraChanged={handleCameraChange} style={{width: '100vw', height: '100vh'}}></Map>;
};

// const MyComponent = () => {
//   const map = useMap();

//   useEffect(() => {
// 	console.log(1)
//     if (!map) return;
// const center = map.getCenter();
//       console.log('New center coordinates:', center?.lat(), center?.lng());
//     // here you can interact with the imperative maps API
//   }, [map]);

//   return <>1</>;
// };


// // function DraggableMap() {
// //   const map = useMap();
// //   const handleDragEnd = () => {
// //     if (map) {
// //       const center = map.getCenter();
// //      //  console.log('New center coordinates:', center.lat(), center.lng());
// //     }
// //   };
// //   return (
// //     <Map defaultZoom={10} defaultCenter={{ lat: 37.7749, lng: -122.4194 }} />
// //   );
// // }

export default function MapPage() {
//   const map = useMap();

// 	const position = {lat: 53.54992, lng: 10.00678};
// // 	  const handleDragEnd = () => {
// //     if (map) {
// //       const center = map.getCenter();
// //       console.log('New center coordinates:', center?.lat(), center?.lng());
// //     }
// //   };

//   useEffect(() => {
// 	console.log(1)
//     if (!map) return;
// const center = map.getCenter();
//       console.log('New center coordinates:', center?.lat(), center?.lng());
//     // here you can interact with the imperative maps API
//   }, [map]);
  return (

	// <></>
 <APIProvider apiKey="XXXXX" language="ES">
	<ControlledMap />
	{/* <DraggableMap /> */}
	  {/* <Map
      style={{width: '100vw', height: '100vh'}}
      defaultCenter={{lat: 22.54992, lng: 0}}
      defaultZoom={3}
     //  gestureHandling={'greedy'}
     //  disableDefaultUI={true}
    ></Map>
    <MyComponent /> */}
    {/* <Map defaultCenter={position} defaultZoom={10} 
    style={{width: '1000px', height: '1000px'}} onDragend={handleDragEnd}>
        <AdvancedMarker position={position} />
      </Map> */}
  </APIProvider>
      
);
}
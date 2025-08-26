'use client'
import React, { useState,  useRef, useEffect } from "react";
import {Map, YMaps ,Placemark} from "@pbe/react-yandex-maps";
import CustomSpinner from "@/components/customSpinner";

export default function Geolocation() {
  const [coordinates, setCoordinates] = useState<any>(null);
  console.log(coordinates)
  useEffect(() => {


     if('geolocation' in navigator) {
            // Retrieve latitude & longitude coordinates from `navigator.geolocation` Web API
            navigator.geolocation.getCurrentPosition(({ coords }) => {
                const { latitude, longitude } = coords;
                setCoordinates([ latitude, longitude ]);
            })
        }


  }, [])

  return (<>
            {!!coordinates ? 
                <YMaps query={{ apikey: process.env.NEXT_PUBLIC_REACT_APP_YANDEX_KEY }} >
                      <section className="map">
                        {!!coordinates && 
                              <Map
                              className="min-h-screen"
                                  state={{
                                      center: coordinates, // координаты центра карты 48.512741, 44.535905
                                      zoom: 13,
                                  }}
                                  width="100%"
                                  height={800}
                              >
                                  <Placemark
                                      geometry={coordinates}
                                      options={{ preset: "islands#oliveStretchyIcon", iconColor: "red", }}
                                  />
                              </Map>
                          }
                      </section>
                  </YMaps>
                  :
                  <CustomSpinner />
              }
    </>
  );
}

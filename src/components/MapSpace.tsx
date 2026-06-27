import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import { MapContainer, TileLayer, LayersControl, FeatureGroup, Circle, GeoJSON, } from 'react-leaflet'
import { EditControl } from 'react-leaflet-draw'
import 'leaflet/dist/leaflet.css'
import 'leaflet-draw/dist/leaflet.draw.css'
import Typography from '@mui/material/Typography'
//import { GeoJsonObject } from 'geojson'
import data from './building_footprints.json'
const building_footprints: any = data

const MapSpace: React.FC = () => {
  const [configData, setConfigData] = useState<Record<string, any>>({})
  const [leftTileURL, setLeftTileURL] = useState('')
  const [rightTileURL, setRightTileURL] = useState('')

  useEffect(() => {
    // Step 1: Parse URL Parameters
    const params = new URLSearchParams(window.location.search)
    const configParam = params.get('config')

    if (configParam) {
      // Step 2: Deserialize JSON
      fetch(configParam)
        .then(response => response.json())
        .then(data => {
          setConfigData(data)
          const leftside = data?.preImageryLayer?.basemapURL
          const rightside = data?.postImageryLayer?.basemapURL
          // Set left and right tile URLs here
          setLeftTileURL(leftside);
          setRightTileURL(rightside);
        })
        .catch(error => {
          console.error('Error fetching JSON:', error);
        });
    }
  }, [])

  const [drawnItems, setDrawnItems] = useState(null)

  const handleChange = (e: any, idx: number) => {
    switch (idx) {
      case 0:
        setLeftTileURL(e.target.value);
        break;
      case 1:
        setRightTileURL(e.target.value);
        break;
      default:
        break;
    }
  }
  const handleLayerCreated = (e: any) => {
    setDrawnItems(e.layers)
    console.log(drawnItems)
  }
  const handleLayerEdited = (e: any) => {
    setDrawnItems(e.layers)
    console.log(drawnItems)
  }
  const zoomLevel = 15
  const MAPS = [
    { name: 'Leftside Map', },
    { name: 'Rightside Map', },
  ]
  const BASEMAPS = [
    { name: 'Esri Topographic Map', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', attrib: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community', checked: true },
    { name: 'Esri World Imagery', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attrib: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community', checked: false },
    { name: 'OpenStreetMap', url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attrib: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors', checked: false },
  ]

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-evenly',
          maxWidth: '100vw',
          mt: '2rem',
        }}
      >
        {MAPS.map((map, idx) => (
          <>
            <Card key={idx}
              variant='outlined'
              sx={{ p: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', }}
            >
              <Typography variant={'h6'}>{map.name}</Typography>
              <TextField
                type="url"
                value={(idx === 0) ? (configData?.preImageryLayer?.basemapURL) : (configData?.postImageryLayer?.basemapURL)}
                variant="filled"
                fullWidth size='small'
                label="Tile Server URL"
                onChange={(e) => handleChange(e, idx)} />
              <MapContainer
                center={[30.989125, -8.183838]}
                zoom={zoomLevel}
                style={{ minWidth: '40vw', minHeight: '60vh', borderRadius: '0.4rem' }}
              >
                <LayersControl position="topright" collapsed={true}>
                  {BASEMAPS.map((basemap, idx) => (
                    <>
                      <LayersControl.BaseLayer key={idx} name={basemap.name} checked={basemap.checked}>
                        <TileLayer
                          url={basemap.url}
                          attribution={basemap.attrib}
                        />
                      </LayersControl.BaseLayer>
                    </>
                  ))}

                  {configData ? (<LayersControl.Overlay name={map.name} checked>
                    <TileLayer
                      url={(idx === 0) ? leftTileURL : rightTileURL}
                      attribution='Damage'
                    />
                  </LayersControl.Overlay>) : null}
                 <GeoJSON key='my-geojson' data={building_footprints} />
                  <FeatureGroup>
                    <EditControl
                      position='topleft'
                      onCreated={(e) => { handleLayerCreated(e) }}
                      onEdited={(e) => { handleLayerEdited(e) }}
                      draw={{
                        rectangle: true,
                        marker: false,
                        circlemarker: false,
                        polyline: false,
                      }}
                    />
                    <Circle center={[51.51, -0.06]} radius={200} />
                  </FeatureGroup>
                  {/*

    <LayersControl.Overlay name="States of America" checked>

    <LayerGroup >
  {data && 
  data.features.map((state) => {
  const coordinates = state.geometry.coordinates[0].map((item) => [item[1], item[0]]);
  const name = state.properties.name;

  return (<Polygon
  pathOptions={{
  fillColor: '#0080ff',
  fillOpacity: 0.7,
  weight: 2,
  opacity: 1,
  color: '#ffff'
  }}
  positions={coordinates}
  >
  <Tooltip>
  {name}
  </Tooltip>
  </Polygon>)

  })
  }
    </LayerGroup>
    </LayersControl.Overlay>
  */}
                  {/*

  <LayersControl.Overlay name="Random shapes" checked>
  <LayerGroup name="States">
  {
  geojsonfile.features.map((state) => {
  const coordinates = state.geometry.coordinates[0].map((item) => [item[1], item[0]]);
  const name = state.properties.name;

  return (<Polygon
  pathOptions={{
  fillColor: '#0080ff',
  fillOpacity: 0.7,
  weight: 2,
  opacity: 1,
  color: '#ffff'
  }}
  positions={coordinates}
  >
  <Tooltip>
  {name}
  </Tooltip>
  </Polygon>)
  })
  }
  </LayerGroup>
  </LayersControl.Overlay>
  */}
                </LayersControl>
              </MapContainer>
            </Card>

          </>
        ))}
      </Box>
    </>
  )
}

export default MapSpace
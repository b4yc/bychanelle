import { useMemo, useState, useEffect } from 'react'
import { Excalidraw } from '@excalidraw/excalidraw'
import '@excalidraw/excalidraw/index.css'

const DiagramPage = () => {
  const [excalidrawAPI, setExcalidrawAPI] = useState(null)

  const initialData = useMemo(
    () =>
      fetch('/bychanelle.excalidraw')
        .then((response) => {
          if (!response.ok) {
            throw new Error('Failed to load diagram file')
          }
          return response.json()
        })
        .then((scene) => ({
          ...scene,
          appState: {
            ...(scene.appState ?? {}),
          },
        })),
    [],
  )

  useEffect(() => {
    if (!excalidrawAPI) return
    initialData.then((scene) => {
      excalidrawAPI.scrollToContent(scene.elements, {
        fitToViewport: true,
        viewportZoomFactor: 1.1,
        animate: true,
        duration: 1000
      })
    })
  }, [excalidrawAPI, initialData])

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Excalidraw
        initialData={initialData}
        viewModeEnabled={true}
        excalidrawAPI={(api) => setExcalidrawAPI(api)}
      />
    </div>
  )
}

export default DiagramPage
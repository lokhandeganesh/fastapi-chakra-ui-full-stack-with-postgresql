import { createFileRoute } from "@tanstack/react-router"

import useAuth from "@/hooks/useAuth"

// 1. Import ArcGIS Core CSS and specific Map Components
import "@arcgis/core/assets/esri/themes/light/main.css"
// Import components directly to register them
import "@arcgis/map-components/dist/components/arcgis-map"
// import "@arcgis/map-components/dist/components/arcgis-search"
import "@arcgis/map-components/dist/components/arcgis-zoom"
import "@arcgis/map-components/dist/components/arcgis-fullscreen"

import { defineCustomElements as defineMapElements } from "@arcgis/map-components/dist/loader"
import { defineCustomElements as defineCalciteElements } from "@esri/calcite-components/dist/loader"

// 2. Register custom elements
defineMapElements()
defineCalciteElements()

export const Route = createFileRoute("/_layout/")({
  component: Dashboard,
  head: () => ({
    meta: [
      {
        title: "Dashboard",
      },
    ],
  }),
})

function Dashboard() {
  const { user: currentUser } = useAuth()

  return (
    <div>
      <div>
        <h1 className="text-2xl truncate max-w-sm">
          Hi, {currentUser?.full_name || currentUser?.email} 👋
        </h1>
        <p className="text-muted-foreground">
          Welcome back, nice to see you again!!!
        </p>
      </div>
      {/* 3. The Map Container */}
      <div className="h-[700px] border rounded-lg overflow-hidden">
         {/* Use lowercase tags with kebab-case attributes */}
        <arcgis-map
          basemap="osm"
          zoom="4"
          center="78.9629, 20.5937"
        >
          <arcgis-zoom slot="top-left"></arcgis-zoom>
          {/* <arcgis-fullscreen position="top-right"></arcgis-fullscreen> */}
        </arcgis-map>
      </div>
    </div>
  )
}

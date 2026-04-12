import { JSX as LocalJSX } from "@arcgis/map-components/dist/types/components";
import React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "arcgis-map": LocalJSX.ArcgisMap & React.HTMLAttributes<HTMLElement>;
      "arcgis-search": LocalJSX.ArcgisSearch & React.HTMLAttributes<HTMLElement>;
      "arcgis-zoom": LocalJSX.ArcgisSZoom & React.HTMLAttributes<HTMLElement>;
      "arcgis-fullscreen": LocalJSX.ArcgisFullscreen & React.HTMLAttributes<HTMLElement>;
    }
  }
}

import socket from "@/images/socket.jpg";
import electricalTools from "@/images/electrical-tools.jpg";
import woodworkBench from "@/images/woodwork-bench.jpg";
import interiorFitOut from "@/images/interior-fit-out.jpg";
import wallFinishing from "@/images/wall-finishing.jpg";
import floorTiling from "@/images/floor-tiling.jpg";
import stoneTiling from "@/images/stone-tiling.jpg";
import acCeilingUnit from "@/images/ac-ceiling-unit.jpg";
import acFilter from "@/images/ac-filter.jpg";
import pipeFitting from "@/images/pipe-fitting.jpg";
import tapRepair from "@/images/tap-repair.jpg";
import ceilingWork from "@/images/ceiling-work.jpg";
import controlPanel from "@/images/control-panel.jpg";
import multimeter from "@/images/multimeter.jpg";
import plastering from "@/images/plastering.jpg";
import carpentryTools from "@/images/carpentry-tools.jpg";
import woodFlooring from "@/images/wood-flooring.jpg";
import acOutdoorUnit from "@/images/ac-outdoor-unit.jpg";
import toolbox from "@/images/toolbox.jpg";
import technician from "@/images/technician.jpg";
import dubaiSkyline from "@/images/dubai-skyline.jpg";

export const photos = {
  socket: { src: socket, alt: "Hands fitting a wall socket with a screwdriver" },
  electricalTools: { src: electricalTools, alt: "Wire cutters, tape and electrical fittings on a bench" },
  woodworkBench: { src: woodworkBench, alt: "Hands sawing timber on a workbench" },
  interiorFitOut: { src: interiorFitOut, alt: "Kitchen interior being finished" },
  wallFinishing: { src: wallFinishing, alt: "Worker finishing the top edge of a wall" },
  floorTiling: { src: floorTiling, alt: "Tiler in a hard hat spreading mortar on a floor" },
  stoneTiling: { src: stoneTiling, alt: "Worker setting stone tiles outdoors" },
  acCeilingUnit: { src: acCeilingUnit, alt: "Technician checking a ceiling-mounted AC unit" },
  acFilter: { src: acFilter, alt: "Filter being removed from a wall-mounted AC unit" },
  pipeFitting: { src: pipeFitting, alt: "Hands tightening a brass pipe fitting with a wrench" },
  tapRepair: { src: tapRepair, alt: "Pliers loosening a tap on a wash basin" },
  ceilingWork: { src: ceilingWork, alt: "Man reaching up to work on a ceiling" },
  controlPanel: { src: controlPanel, alt: "Open electrical control panel with wiring" },
  multimeter: { src: multimeter, alt: "Technician testing equipment with a multimeter" },
  plastering: { src: plastering, alt: "Worker levelling a plastered wall" },
  carpentryTools: { src: carpentryTools, alt: "Drill, hammer and screws beside a timber board" },
  woodFlooring: { src: woodFlooring, alt: "Gloved hand driving a screw into wood flooring" },
  acOutdoorUnit: { src: acOutdoorUnit, alt: "Gauges connected to an outdoor AC unit" },
  toolbox: { src: toolbox, alt: "Technician with a toolbox beside an open kitchen sink cabinet" },
  technician: { src: technician, alt: "Technician in orange gloves working on machinery" },
  dubaiSkyline: { src: dubaiSkyline, alt: "Downtown Dubai at dawn" },
} as const;

export type PhotoName = keyof typeof photos;

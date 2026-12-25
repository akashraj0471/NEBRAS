export type Faq = { q: string; a: string };

export type ServiceContent = {
  /** Search title, in the words people type */
  metaTitle: string;
  /** Direct answer to "what is this service?", quotable on its own */
  answer: string;
  signs: string[];
  faqs: Faq[];
};

export const serviceContent: Record<string, ServiceContent> = {
  electrical: {
    metaTitle: "Electrical repairs and light fitting in Dubai",
    answer:
      "Nebras Al Fajer repairs, replaces and installs light fittings, switches, sockets and electrical accessories in homes, offices and commercial properties in Dubai. We look for the cause of the fault before replacing a part, so a new fitting doesn’t hide an old problem.",
    signs: ["A socket or switch feels warm, buzzes or looks discoloured", "Lights flicker, or bulbs fail soon after you change them", "A breaker trips again after you reset it", "A plug only works when it is held at an angle"],
    faqs: [
      { q: "Why does my circuit breaker keep tripping?", a: "The usual causes are too many appliances on one circuit, a faulty appliance, or a short circuit or earth leakage. Unplug everything on that circuit and reset the breaker once. If it trips again with nothing plugged in, leave it off and call an electrician, because the fault is probably in the wiring or a fitting." },
      { q: "Is a warm or buzzing socket dangerous?", a: "It can be. Heat, buzzing or brown marks often mean a loose connection, which can lead to a fire. Stop using the socket, switch that circuit off at the distribution board and have it checked." },
      { q: "Should a faulty switch or socket be repaired or replaced?", a: "It depends on where the fault is. If the wiring is sound and the accessory is worn or cracked, replacing it is normally the better choice. If the connection behind it has come loose, that needs correcting first, or the new part will fail too." },
    ],
  },
  "engraving-ornamentation": {
    metaTitle: "Engraving and ornamentation works in Dubai",
    answer:
      "Nebras Al Fajer carries out decorative engraving and ornamentation for interiors, doors, fixtures, feature walls and architectural details in Dubai. Work can be new or restored, with patterns and motifs chosen to suit the property.",
    signs: ["A plain wall, door or panel needs a focal point", "Existing decorative work is worn, chipped or incomplete", "A fit-out calls for a custom pattern or motif", "New details need to match older ones"],
    faqs: [
      { q: "What can be engraved or ornamented in a property?", a: "Common choices are doors, wall panels, feature walls, metalwork, fixtures and architectural trims. The right method depends on the material, its thickness and where it sits, so it helps to share photos and measurements early." },
      { q: "Can old decorative work be restored instead of replaced?", a: "Often, yes. If the base material is sound, missing or worn detail can usually be repaired and refinished to match. If the base is rotten, corroded or loose, replacing that section may last longer." },
      { q: "What should I prepare before asking for custom ornamentation?", a: "Have photos of the space, rough dimensions, the material if you know it, and one or two examples of patterns you like. That is enough to start a useful conversation about what is practical." },
    ],
  },
  painting: {
    metaTitle: "House and office painting in Dubai",
    answer:
      "Nebras Al Fajer paints villas, apartments, offices and commercial spaces in Dubai, inside and out. The work covers surface preparation, crack and minor damage repair, ceilings, feature walls, colour changes and touch-ups.",
    signs: ["Paint is peeling, bubbling or powdery to the touch", "Marks and stains no longer wash off", "Colour has faded unevenly, especially in sunlight", "You are moving in, moving out or handing over a property"],
    faqs: [
      { q: "Why is my paint peeling or bubbling?", a: "Moisture behind the paint is the most common reason, followed by painting over dust, grease or a loose old coat. Find and fix any leak or damp first. Repainting over a damp wall only hides the problem for a short time." },
      { q: "How should walls be prepared before painting?", a: "Move or cover furniture, scrape off loose paint, fill cracks and holes, sand the repairs smooth, clean off dust and grease, and prime bare or stained areas. Good preparation has more effect on the result than an extra coat of paint." },
      { q: "How many coats of paint does a wall need?", a: "Two coats over a sound, primed surface is typical. A strong colour change, bare plaster or a very porous wall may need more. The paint maker’s instructions should decide drying time between coats." },
    ],
  },
  tiling: {
    metaTitle: "Floor and wall tiling in Dubai",
    answer:
      "Nebras Al Fajer installs, repairs and replaces floor and wall tiles in Dubai, including bathrooms, kitchens, villas, apartments, offices and feature walls. Work includes surface preparation, alignment, grouting and joint finishing.",
    signs: ["A tile sounds hollow when you tap it", "Tiles have cracked, lifted or come loose", "Grout is crumbling, missing or stained", "Water is getting behind tiles in a bathroom or kitchen"],
    faqs: [
      { q: "Can one cracked tile be replaced without redoing the floor?", a: "Usually, yes, if the tiles around it are firmly fixed and a matching tile is available. The cracked tile is cut out, the bed is cleaned and a new tile is set and grouted. Several cracks in a line can point to movement underneath, which should be checked first." },
      { q: "Why do tiles sound hollow or lift up?", a: "A hollow sound means there is a gap between the tile and the adhesive. Poor adhesive coverage, movement in the floor, moisture and a lack of expansion joints are common causes. Hollow tiles are more likely to crack under weight." },
      { q: "Is grout waterproof?", a: "Standard cement grout resists water but is not fully waterproof. In wet areas, the waterproofing layer under the tiles does the main job. Replacing damaged grout and sealant still matters, because gaps let more water through." },
    ],
  },
  "air-conditioning": {
    metaTitle: "AC repair, servicing and installation in Dubai",
    answer:
      "Nebras Al Fajer installs, services and repairs air conditioning, ventilation and air filtration systems in Dubai. We work on homes, offices, commercial spaces and warehouses, covering filters, ducts, airflow, cooling performance and preventive maintenance.",
    signs: ["The AC runs but the room stays warm", "Airflow is weak or uneven between rooms", "Water drips from the indoor unit", "There is a musty smell or a new noise"],
    faqs: [
      { q: "Why is my AC running but not cooling?", a: "A blocked filter is the simplest cause and the first thing to check. Others include a dirty coil, a blocked outdoor unit, low refrigerant from a leak, or a failed part such as a capacitor or fan motor. If cleaning the filter doesn’t help, the system needs a technician." },
      { q: "How often should an AC be serviced in Dubai?", a: "Twice a year is a sensible starting point for a home, with one service before summer. Systems that run all day, or in dusty places, may need more. Filters should be checked about once a month during heavy use." },
      { q: "Why is water leaking from my indoor AC unit?", a: "The drain line is often blocked, so condensation overflows inside. A frozen coil or a badly levelled unit can also cause it. Switch the unit off to limit damage, and have the drain cleared and the cause checked." },
    ],
  },
  plumbing: {
    metaTitle: "Plumbing and pipe repair in Dubai",
    answer:
      "Nebras Al Fajer installs sanitary fixtures and repairs pipes in homes and commercial properties in Dubai and across the UAE. That includes basins, toilets, showers, water supply and drainage pipes, leaks and blockages.",
    signs: ["Damp patches appear on a wall or ceiling", "Your water bill rises without a clear reason", "Water drains slowly or a drain smells", "A tap drips or a toilet keeps running"],
    faqs: [
      { q: "What should I do first when a pipe leaks?", a: "Close the nearest shut-off valve, or the main water valve if you can’t find it. Switch off electricity in the area if water is near sockets or lights and you can do so safely. Then collect the water, take photos and call a plumber." },
      { q: "How can I tell if I have a hidden water leak?", a: "Turn off every tap and appliance that uses water, then watch the water meter for 30 minutes or more. If the reading changes, water is escaping somewhere. Damp patches, peeling paint and a musty smell are other signs." },
      { q: "Why does my drain keep blocking?", a: "Grease, hair, wipes and soap build up inside the pipe. If it blocks again soon after clearing, the cause may be deeper, such as a damaged pipe or poor slope. Repeated use of strong chemicals can harm some pipes, so find the cause instead." },
    ],
  },
  wallpaper: {
    metaTitle: "Wallpaper installation and repair in Dubai",
    answer:
      "Nebras Al Fajer installs, repairs, replaces and removes wallpaper in homes, offices, shops and hospitality spaces in Dubai. We prepare the surface, measure and align the pattern, and finish joints, corners and edges.",
    signs: ["Edges or seams are lifting", "Bubbles or creases have appeared", "The paper is torn, faded or stained", "You want a feature wall without building work"],
    faqs: [
      { q: "Can peeling wallpaper be fixed without replacing it?", a: "Yes, if the paper is in good condition and the wall is dry. Lifted seams can be cleaned and re-pasted. If there is damp behind the paper, the moisture has to be dealt with first or it will lift again." },
      { q: "Can wallpaper go over old wallpaper?", a: "It is possible but rarely the best choice. Old seams can show through, and the weight of the new paper can pull the old layer off. Removing the old paper and preparing the wall gives a flatter, longer-lasting finish." },
      { q: "How do I work out how much wallpaper I need?", a: "Measure the width and height of each wall and note the roll size and pattern repeat. Large patterns need more paper because each strip has to line up. Order from one batch, with some spare, so the colour matches." },
    ],
  },
  electromechanical: {
    metaTitle: "Electromechanical services in Dubai",
    answer:
      "Nebras Al Fajer installs, services and repairs electromechanical equipment for residential, commercial, industrial and facility sites in Dubai. That covers motors, pumps, ventilation equipment and control panels, with inspection, fault finding and preventive maintenance.",
    signs: ["A pump or motor is louder or hotter than usual", "Equipment trips, stops or restarts by itself", "Water pressure or airflow has dropped", "Nobody can say when the equipment was last inspected"],
    faqs: [
      { q: "What does electromechanical maintenance include?", a: "It covers equipment that has both electrical and mechanical parts, such as pumps, motors, fans and control panels. Typical tasks are inspection, cleaning, lubrication, tightening connections, testing performance and replacing worn parts." },
      { q: "What is the difference between preventive and corrective maintenance?", a: "Preventive maintenance is planned work that keeps equipment running and finds wear early. Corrective maintenance repairs a fault after it appears. Most sites need both, but regular inspections can reduce the number of unplanned stops." },
      { q: "Why does a pump or motor keep overheating?", a: "Common causes are overload, poor ventilation, worn bearings, a blocked pump or a supply voltage problem. Switch it off and have it checked, because running a motor hot shortens its life and can burn out the windings." },
    ],
  },
  plastering: {
    metaTitle: "Plastering and wall crack repair in Dubai",
    answer:
      "Nebras Al Fajer plasters and repairs walls and ceilings in homes, offices and commercial properties in Dubai. Work includes internal and external plaster, crack repair, levelling, re-plastering and preparing surfaces for paint or wallpaper.",
    signs: ["Cracks have opened in a wall or ceiling", "Plaster sounds hollow or is coming away", "The surface is uneven under light", "Damp has left bubbles, stains or powder"],
    faqs: [
      { q: "Are cracks in plaster serious?", a: "Fine hairline cracks are common and mostly cosmetic. Get advice if a crack is wider than about 5 mm, keeps growing, runs diagonally from a door or window, or appears on both sides of a wall. Those can be signs of movement in the building." },
      { q: "How long should new plaster dry before painting?", a: "It depends on thickness, type and ventilation, and can range from a few days for a thin skim to several weeks for a full coat. The plaster should be an even, pale colour with no dark patches before any paint goes on." },
      { q: "Can damaged plaster be patched, or must the wall be redone?", a: "If the damage is local and the plaster around it is firm, a patch is enough. If large areas sound hollow when tapped, or damp has spread, re-plastering the section will usually last longer." },
    ],
  },
  "carpentry-flooring": {
    metaTitle: "Carpentry and wood flooring in Dubai",
    answer:
      "Nebras Al Fajer provides carpentry and wood flooring in Dubai: doors, frames, cabinets, shelves, partitions, and laminate or engineered wood floors. We install new work, replace damaged planks, and repair and adjust existing woodwork.",
    signs: ["Doors stick, drop or no longer close", "Floor planks are lifting, scratched or swollen", "Cabinet hinges or drawers have failed", "You need storage built to fit a space"],
    faqs: [
      { q: "Can one damaged floor plank be replaced?", a: "Often, yes. A plank can be cut out and replaced if a matching board is available. With click-fit laminate it may be easier to lift the floor from the nearest wall. If the damage came from water, fix the source first." },
      { q: "What is the difference between laminate and engineered wood flooring?", a: "Laminate has a printed wood image under a hard wear layer, so it resists scratches and usually costs less. Engineered wood has a real wood surface over layered board, so it looks and feels like timber, and some types can be sanded." },
      { q: "Why has my wooden door started sticking?", a: "Wood swells as it takes in moisture, and hinges loosen with use. Tightening or repositioning the hinges solves many cases. If the door has swollen, wait until it is dry before planing, or it may end up too small." },
    ],
  },
};

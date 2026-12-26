import type { PhotoName } from "./photos";

type Section = { heading: string; text?: string[]; steps?: string[]; points?: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Two or three sentences that answer the title in full */
  answer: string;
  photo: PhotoName;
  services: string[];
  published: string;
  sections: Section[];
};

export const guides: Guide[] = [
  {
    slug: "ac-not-cooling",
    title: "AC running but not cooling? Check these things first",
    description: "Five safe checks to make when your AC runs but the room stays warm, and the signs that mean you need a technician.",
    answer: "If your AC runs but doesn’t cool, check the thermostat settings, clean the filter, open every vent and clear the outdoor unit. If the room is still warm after an hour or two, switch the AC off and call a technician. Ice, leaks and burning smells need a technician straight away.",
    photo: "acCeilingUnit", services: ["air-conditioning"], published: "2026-12-25",
    sections: [
      { heading: "What to check yourself", steps: ["Set the thermostat to cool mode and a few degrees below room temperature. Replace its batteries if the display is dim.", "Switch the unit off, take out the filter and look at it. If light doesn’t pass through, wash or replace it, and let a washable filter dry fully before it goes back.", "Open all supply vents, and move furniture or curtains away from them.", "Look at the outdoor unit, if you can reach it safely. Leaves, sand and stored items around it stop heat escaping.", "Close doors and windows, then give the system an hour or two."] },
      { heading: "When to call a technician", text: ["Some faults can’t be fixed by cleaning, and running the system can make them worse. Switch it off and call if you notice any of these."], points: ["Ice on the pipes or the indoor coil", "Water dripping from the indoor unit", "A burning smell, or a breaker that trips when the AC starts", "The outdoor fan doesn’t turn", "Cooling fades again soon after a refrigerant top-up, which suggests a leak"] },
      { heading: "Why topping up refrigerant isn’t a repair", text: ["Refrigerant moves in a sealed loop and isn’t used up like fuel. If the level is low, it has leaked. A top-up without finding the leak brings cooling back for a while, and then the same problem returns."] },
      { heading: "How to stop it happening again", text: ["Check filters about once a month while the AC is in heavy use, and book a service before summer. Dust and long running hours make this matter more in Dubai than in milder places."] },
    ],
  },
  {
    slug: "water-leak-first-steps",
    title: "Water leak at home: what to do in the first ten minutes",
    description: "The first steps to take when a pipe leaks: which valve to close, how to stay safe, and what to photograph.",
    answer: "Close the shut-off valve nearest the leak, or the main valve if you can’t find it. If water is near sockets or lights, switch off that circuit, but only if you can reach the board without standing in water. Then contain the water, take photos and call a plumber.",
    photo: "pipeFitting", services: ["plumbing", "plastering", "painting"], published: "2026-12-25",
    sections: [
      { heading: "The first ten minutes", steps: ["Close the nearest valve. Sinks and toilets usually have a small one on the supply pipe. If that fails, close the main valve.", "Keep away from wet sockets, switches and appliances. Turn off the circuit at the board if it is safe to reach.", "Catch dripping water, and move furniture, rugs and electronics.", "Take photos and a short video before you clean up. Your landlord, building management or insurer may ask for them.", "Tell building management if you live in an apartment, because the source may be on another floor."] },
      { heading: "How to check for a hidden leak", text: ["Turn off every tap, and any washing machine or dishwasher. Read the water meter, wait at least 30 minutes without using water, then read it again. A change means water is escaping somewhere."], points: ["Paint that bubbles or peels in one spot", "A musty smell that cleaning doesn’t remove", "Warm patches on a floor above hot water pipes", "A bill that rises although your habits haven’t changed"] },
      { heading: "What to repair after the leak is fixed", text: ["Let the wall or ceiling dry completely before you patch plaster or repaint. Closing in moisture leads to new stains, bubbles and mould. Drying can take days or weeks, depending on how much water got in."] },
    ],
  },
  {
    slug: "breaker-keeps-tripping",
    title: "Why does my breaker keep tripping, and what should I do?",
    description: "How to find out whether an appliance or the wiring is tripping your breaker, and when to stop and call an electrician.",
    answer: "A breaker trips to protect you from overload, a short circuit or earth leakage. Unplug everything on the circuit and reset it once. If it holds, plug items in one at a time to find the faulty one. If it trips with nothing connected, leave it off and call an electrician.",
    photo: "socket", services: ["electrical", "electromechanical"], published: "2026-12-25",
    sections: [
      { heading: "How to find the cause", steps: ["Note which breaker has tripped and which rooms or sockets have lost power.", "Unplug everything on that circuit, and turn off its lights.", "Push the breaker fully off, then on again. Do this once only.", "If it holds, plug in one item at a time. The one that trips it again is likely to be faulty.", "If it trips with nothing connected, leave it off. The fault is probably in the wiring or a fixed fitting."] },
      { heading: "What the pattern tells you", points: ["Trips when several appliances run together: the circuit is probably overloaded", "Trips the moment one appliance is switched on: that appliance is probably faulty", "Trips in wet weather or after a leak: moisture may have reached the wiring or an outdoor fitting", "Trips at random with nothing new connected: a connection or the breaker itself may be failing"] },
      { heading: "What not to do", text: ["Don’t fit a larger breaker to stop the tripping. The breaker is sized to protect the cable, and a bigger one can let the cable overheat. Don’t tape or hold a breaker on either.", "Call for help immediately if you smell burning, see scorch marks or hear buzzing from the board."] },
    ],
  },
  {
    slug: "cracks-in-walls",
    title: "Cracks in walls: which are harmless and which need attention",
    description: "How to tell a cosmetic plaster crack from one that needs an engineer, and how to monitor and repair it.",
    answer: "Hairline cracks in plaster are common and usually cosmetic. Get professional advice if a crack is wider than about 5 mm, is growing, runs diagonally from a door or window, or shows on both sides of the wall. Repair the surface only once you know the crack has stopped moving.",
    photo: "wallFinishing", services: ["plastering", "painting"], published: "2026-12-25",
    sections: [
      { heading: "Cracks that are usually cosmetic", points: ["Fine, map-like lines in plaster that has dried and shrunk", "Straight, thin lines where two materials meet, such as a block wall and a concrete column", "Small cracks above doors that don’t change over the months"] },
      { heading: "Cracks that need advice", text: ["These can point to movement in the building. Ask a structural engineer before any cosmetic work starts, and tell building management if you live in an apartment."], points: ["Wider than about 5 mm, or wider at one end than the other", "Diagonal or stepped, especially from the corner of an opening", "Visible on both sides of the same wall", "Together with doors that suddenly stick or floors that slope", "In a beam or column, or with rust stains"] },
      { heading: "How to monitor a crack", steps: ["Mark both ends with a pencil and write the date.", "Measure the widest point and photograph it beside a ruler.", "Check again every two weeks for two to three months.", "If the length or width changes, ask for advice before repairing."] },
      { heading: "How a stable crack is repaired", text: ["Loose material is raked out, the crack is cleaned and filled, and a reinforcing tape or mesh may be added where materials meet. The repair is then levelled, sanded, primed and painted. Filling a crack without cleaning it is the main reason it shows again."] },
    ],
  },
  {
    slug: "dubai-property-maintenance-checklist",
    title: "Property maintenance checklist for Dubai homes and offices",
    description: "What to check monthly, before summer, after summer and once a year in a Dubai home or office.",
    answer: "Check AC filters, drains and visible pipes every month. Service the AC and test pumps before summer. After summer, inspect outdoor paint, sealant and roof drains before the rainy months. Once a year, have electrical fittings, grout, doors and wood floors looked over.",
    photo: "toolbox", services: ["air-conditioning", "plumbing", "electrical", "carpentry-flooring"], published: "2026-12-25",
    sections: [
      { heading: "Every month", points: ["Look at AC filters, and clean them if they are dusty", "Run water in sinks and showers you rarely use, so drains don’t dry out and smell", "Look under sinks and around the water heater for drips", "Press the test button on the earth leakage breaker, if your board has one"] },
      { heading: "Before summer, around March and April", points: ["Have the AC serviced, including the drain line and outdoor unit", "Check door and window seals, which keep cool air in", "Test water pumps and listen for new noises", "Clean ventilation fans and grilles"] },
      { heading: "After summer, around October and November", points: ["Look for faded, cracked or peeling paint outside", "Clear balcony and roof drains before the rainy months", "Renew cracked sealant around windows", "Check outdoor lights and sockets for damage and missing covers"] },
      { heading: "Once a year", points: ["Have sockets, switches and the distribution board inspected", "Renew worn grout and sealant in bathrooms and kitchens", "Tighten door hinges and cabinet fittings", "Look at wood floors for lifting, swelling or gaps"] },
      { heading: "Why it is worth writing down", text: ["Keep a simple list of dates, work done and photos. It shows which problems keep coming back, and helps a technician find the cause faster."] },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const guidesFor = (service: string) => guides.filter((g) => g.services.includes(service));

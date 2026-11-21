export type Fault = {
  id: string;
  title: string;
  category: string;
  symptoms: string[];
  causes: string[];
  checks: string[];
  urgency: 'Stop safely' | 'Address soon' | 'Monitor';
  codes: string[];
  aliases: string[];
  summary: string;
};

export const faults: Fault[] = [
  {
    id: 'engine-misfire', title: 'Engine misfire', category: 'Engine',
    symptoms: ['Engine shudders or runs unevenly', 'Loss of power, especially when accelerating', 'Flashing check-engine light may appear'],
    causes: ['Worn spark plug or ignition coil', 'Fuel delivery issue', 'Air leak or sensor fault'],
    checks: ['Notice whether the check-engine light is flashing or steady.', 'With the engine off and cool, look for disconnected ignition or intake hoses.', 'A scan tool can help identify which cylinder or system needs attention.'],
    urgency: 'Address soon', codes: ['P0300', 'P0301', 'P0302'], aliases: ['rough idle', 'shaking engine', 'judder', 'engine vibration', 'hesitation'],
    summary: 'A misfire means one or more cylinders are not contributing power consistently. Several different faults can feel alike, so a code is a clue—not a diagnosis.',
  },
  {
    id: 'battery-no-start', title: 'Weak battery or no-start', category: 'Electrical',
    symptoms: ['Engine turns slowly or will not crank', 'Clicking sound when turning the key', 'Dash lights dim or reset'],
    causes: ['Discharged or aged battery', 'Loose or corroded battery connection', 'Charging system or starter fault'],
    checks: ['Check that the battery terminals look secure and free of heavy corrosion.', 'If safe, try a jump-start using the vehicle manual instructions.', 'If the vehicle starts, arrange a battery and charging-system test.'],
    urgency: 'Address soon', codes: [], aliases: ['dead battery', 'clicking when starting', 'car wont start', 'slow crank', 'no crank'],
    summary: 'Starting trouble can come from the battery, its connections, the starter, or the charging system. A voltage test can help separate them.',
  },
  {
    id: 'brake-noise', title: 'Brake noise or reduced braking', category: 'Brakes',
    symptoms: ['Squealing, grinding, or scraping while braking', 'Brake pedal feels soft or unusually hard', 'Vehicle pulls or takes longer to stop'],
    causes: ['Worn brake pads or shoes', 'Rotor or drum wear', 'Hydraulic leak or brake-system fault'],
    checks: ['Listen for whether the sound happens only when braking or continuously.', 'Look for a brake warning light or fluid leak without touching hot components.', 'Do not continue driving if braking feels reduced or a leak is visible.'],
    urgency: 'Stop safely', codes: [], aliases: ['grinding brakes', 'squeaky brakes', 'soft brake pedal', 'brakes not working', 'brake warning light'],
    summary: 'Brake sounds vary, but grinding, a soft pedal, or reduced stopping ability can indicate a safety-critical problem.',
  },
  {
    id: 'overheating', title: 'Engine overheating', category: 'Cooling',
    symptoms: ['Temperature gauge rises above its normal range', 'Steam or a sweet smell from the engine area', 'Temperature warning light illuminates'],
    causes: ['Low coolant or a leak', 'Cooling fan, thermostat, or radiator issue', 'Water pump or belt problem'],
    checks: ['Pull over safely and switch off the engine if the temperature warning appears.', 'Never open a hot radiator or coolant cap; allow the engine to cool fully.', 'Once cool, look for puddles or visibly low coolant and arrange professional help.'],
    urgency: 'Stop safely', codes: ['P0217'], aliases: ['hot engine', 'temperature warning', 'steam from hood', 'coolant leak'],
    summary: 'Continuing to drive an overheating engine may cause severe damage. Let it cool and do not open a pressurised cooling system while hot.',
  },
  {
    id: 'check-engine', title: 'Check-engine light', category: 'Engine',
    symptoms: ['Amber engine-shaped warning light remains on', 'Vehicle may feel completely normal', 'Fuel economy or performance may change'],
    causes: ['Emissions or sensor issue', 'Fuel, ignition, or air-intake fault', 'Loose fuel cap on some vehicles'],
    checks: ['If the light is flashing or the vehicle runs badly, reduce speed and stop safely.', 'If steady and the car feels normal, check the fuel cap is fitted correctly.', 'Read stored diagnostic codes with a suitable scan tool; confirm the cause before replacing parts.'],
    urgency: 'Address soon', codes: ['P0420', 'P0171', 'P0442'], aliases: ['engine light', 'mil light', 'warning light', 'service engine soon'],
    summary: 'The check-engine light reports that the vehicle detected a fault. It does not identify the failed part by itself.',
  },
  {
    id: 'flat-tire', title: 'Low tyre pressure or flat tyre', category: 'Tyres & wheels',
    symptoms: ['Tyre-pressure warning appears', 'Vehicle pulls or steering feels heavy', 'Visible deflation or tyre damage'],
    causes: ['Puncture or leaking valve', 'Temperature-related pressure change', 'Wheel or tyre damage'],
    checks: ['Stop in a safe place if a tyre looks flat or handling changes.', 'Check all tyre pressures when tyres are cool and compare with the vehicle placard.', 'Do not drive on a visibly damaged or very low tyre; use the spare only as instructed.'],
    urgency: 'Stop safely', codes: [], aliases: ['tpms', 'tire pressure', 'tyre pressure light', 'puncture', 'flat tire'],
    summary: 'Pressure warnings can have several causes. Correct pressures are listed on the vehicle placard, not usually on the tyre sidewall.',
  },
  {
    id: 'alternator', title: 'Charging system warning', category: 'Electrical',
    symptoms: ['Battery-shaped warning light while driving', 'Lights dim or electrical features behave strangely', 'Vehicle may stall after some time'],
    causes: ['Alternator or regulator fault', 'Loose, worn, or slipping drive belt', 'Battery or wiring connection problem'],
    checks: ['Reduce electrical load and find a safe place to stop if the warning stays on.', 'With the engine off, check for an obviously damaged or missing belt only if accessible.', 'Arrange a charging-system test; a battery light does not always mean the battery itself is faulty.'],
    urgency: 'Address soon', codes: ['P0562'], aliases: ['battery light', 'alternator not charging', 'dim headlights', 'charging light'],
    summary: 'A charging warning means the battery may not be receiving charge. The vehicle could lose electrical power while driving.',
  },
  {
    id: 'oil-pressure', title: 'Low oil-pressure warning', category: 'Engine',
    symptoms: ['Red oil-can warning light', 'Warning appears while engine is running', 'Possible ticking or knocking noise'],
    causes: ['Low engine-oil level', 'Oil pump, filter, or pressure fault', 'Incorrect oil or internal engine wear'],
    checks: ['Stop the engine as soon as it is safe; do not keep driving with a red oil-pressure warning.', 'After parking level and allowing time to settle, check the oil level as described in the manual.', 'If the warning remains or the oil level is normal, arrange recovery or professional inspection.'],
    urgency: 'Stop safely', codes: [], aliases: ['oil light', 'oil pressure light', 'red oil warning', 'engine knocking'],
    summary: 'Oil pressure is essential to protect the engine. This warning is different from a routine oil-change reminder.',
  },
  {
    id: 'abs-warning', title: 'ABS warning light', category: 'Brakes',
    symptoms: ['ABS light remains on after starting', 'ABS may not intervene during hard braking', 'A separate brake warning light may also appear'],
    causes: ['Wheel-speed sensor or wiring fault', 'Low system voltage', 'ABS control or hydraulic fault'],
    checks: ['If the red brake warning light is also on or braking feels abnormal, stop safely.', 'If only the ABS light is on and braking feels normal, drive cautiously and arrange diagnosis soon.', 'A scan tool that can read ABS codes may be required.'],
    urgency: 'Address soon', codes: ['C0035', 'C0040'], aliases: ['abs light', 'anti lock brakes', 'wheel speed sensor'],
    summary: 'With an ABS fault, conventional braking may remain but anti-lock assistance may not work as intended.',
  },
  {
    id: 'low-coolant', title: 'Coolant loss or visible leak', category: 'Cooling',
    symptoms: ['Coolant level repeatedly drops', 'Coloured liquid or residue under the vehicle', 'Heater output changes or temperature rises'],
    causes: ['Hose, radiator, or reservoir leak', 'Water pump seal leak', 'Less commonly, an internal engine leak'],
    checks: ['Check the coolant level only when the engine is fully cool.', 'Do not remove the coolant cap while hot or add cold coolant to a very hot engine.', 'Repeated loss needs inspection even if the temperature gauge seems normal.'],
    urgency: 'Address soon', codes: [], aliases: ['coolant leak', 'losing coolant', 'antifreeze leak', 'puddle under car'],
    summary: 'Small leaks can become larger under pressure. Never rely on topping up repeatedly instead of finding the source.',
  },
  {
    id: 'transmission-slip', title: 'Transmission slipping or harsh shifting', category: 'Transmission',
    symptoms: ['Engine speed rises without matching acceleration', 'Delayed, harsh, or unexpected gear changes', 'Transmission warning or unusual smell'],
    causes: ['Fluid level or condition issue', 'Sensor, control, or clutch wear', 'Mechanical transmission fault'],
    checks: ['Note which gears or conditions trigger the symptom.', 'Do not check or add transmission fluid unless the vehicle manual gives a safe procedure.', 'If drive is lost, shifts become unpredictable, or a warning appears, stop safely and seek help.'],
    urgency: 'Address soon', codes: ['P0700', 'P0730'], aliases: ['gear slipping', 'rough shifting', 'transmission jerking', 'automatic gearbox'],
    summary: 'Transmission symptoms can come from electronic or mechanical causes. Fluid procedures differ significantly between vehicles.',
  },
  {
    id: 'steering-vibration', title: 'Steering wheel vibration', category: 'Tyres & wheels',
    symptoms: ['Steering wheel shakes at certain speeds', 'Vibration changes while braking', 'Vehicle pulls to one side'],
    causes: ['Wheel imbalance or tyre damage', 'Brake rotor variation', 'Suspension or steering component wear'],
    checks: ['If vibration is sudden or severe, slow down carefully and stop in a safe place.', 'Look for obvious tyre bulges or damage without driving further on a damaged tyre.', 'A workshop can inspect wheel balance, brakes, and suspension.'],
    urgency: 'Monitor', codes: [], aliases: ['car shakes at speed', 'wheel wobble', 'shaking steering wheel', 'vibrating car'],
    summary: 'The speed and conditions where vibration occurs help narrow the possibilities, but inspection is needed to confirm the cause.',
  },
];

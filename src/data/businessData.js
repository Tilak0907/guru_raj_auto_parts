export const BUSINESS_INFO = {
  name: 'Raj Electrical & Auto Parts',
  shortName: 'Raj Electrical',
  owner: 'Rajkumar Pandian',
  corpNumber: '18398925 CANADA INC',
  phoneDisplay: '(647) 962-9685',
  phoneRaw: '6479629685',
  phoneHref: 'tel:+16479629685',
  addressLine1: '15 Terryhill Crescent',
  addressLine2: 'Toronto, ON M1S 3X2',
  fullAddress: '15 Terryhill Crescent, Toronto, ON M1S 3X2',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=15+Terryhill+Crescent+Toronto+ON+M1S+3X2',
  serviceHours: [
    { days: 'Mon – Sat', hours: '7:30 AM – 8:00 PM' },
    { days: 'Sunday & Emergency', hours: '9:00 AM – 5:00 PM (On-Call)' },
  ],
  serviceZones: [
    'Scarborough',
    'North York',
    'Markham',
    'Downtown Toronto',
    'Etobicoke',
    'Pickering & Ajax',
    'Richmond Hill',
    'Mississauga East',
  ],
};

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Doorstep Repair', href: '#doorstep' },
  { label: 'In Action', href: '#in-action' },
  { label: 'Auto Parts', href: '#auto-parts' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export const ELECTRICAL_SERVICES = [
  {
    id: 'alternator-charging',
    title: 'Alternators & Charging Systems',
    tag: 'Charging & Power',
    description:
      'Complete voltage-drop, ripple, and output testing followed by OEM-spec alternator replacement right in your driveway or at our base.',
    highlights: [
      'Load & voltage regulator testing',
      'Serpentine belt & tensioner check',
      'High-output commercial alternators',
    ],
  },
  {
    id: 'starters-ignition',
    title: 'Starter Motors & No-Start Rescue',
    tag: 'Rapid Dispatch',
    description:
      'Car clicks or stays silent when you turn the key? We pinpoint relay, solenoid, neutral safety switch, and starter motor failures fast.',
    highlights: [
      'Starter draw & solenoid diagnostics',
      'Ignition switch & immobilizer checks',
      'Same-day mobile starter swaps',
    ],
  },
  {
    id: 'battery-parasitic',
    title: 'AGM Batteries & Parasitic Drain',
    tag: 'Battery Specialists',
    description:
      'Deep-cycle AGM/EFB battery replacement with BMS registration, plus thermal & milliamps parasitic draw hunting for overnight dead batteries.',
    highlights: [
      'CCA cold-crank testing for Toronto winters',
      'BMS computer battery coding',
      'Terminal & ground strap restoration',
    ],
  },
  {
    id: 'ecu-diagnostics',
    title: 'ECU, CAN-Bus & OBD-II Diagnostics',
    tag: 'Computer Diagnostics',
    description:
      'Factory-grade bidirectional scanning for check engine lights, ABS/SRS modules, CAN-bus communication faults, and intermittent misfires.',
    highlights: [
      'Live sensor waveform & live data capture',
      'Module communication fault tracing',
      'Pre-purchase electrical health reports',
    ],
  },
  {
    id: 'wiring-harness',
    title: 'Wiring Harness & Short-Circuit Repair',
    tag: 'Precision Wiring',
    description:
      'Rodent damage, corroded connectors, blown main fuses, and trailer/accessory wiring fixed using soldered marine-grade heat-shrink seals.',
    highlights: [
      'Under-hood & chassis loom repair',
      'Relay box & fuse block rebuilding',
      'Water-ingress corrosion remediation',
    ],
  },
  {
    id: 'lighting-sensors',
    title: 'Sensors, Lighting & Power Accessories',
    tag: 'OEM Electronics',
    description:
      'Headlight modules, ballasts, O2/MAF/crankshaft sensors, power windows, blower motors, and cooling fan circuits diagnosed and replaced.',
    highlights: [
      'LED / HID headlight & DRL modules',
      'Cam, crank, ABS & O2 sensor swaps',
      'HVAC blower & radiator fan relays',
    ],
  },
];

export const SYMPTOM_QUICK_MATCH = [
  {
    symptom: 'Clicking sound, engine will not crank',
    likelyCause: 'Weak battery, starter solenoid fault, or corroded terminal.',
    recommendedService: 'Starter Motors & No-Start Rescue',
  },
  {
    symptom: 'Battery light on dashboard while driving',
    likelyCause: 'Failing alternator, broken drive belt, or PCM charging control issue.',
    recommendedService: 'Alternators & Charging Systems',
  },
  {
    symptom: 'Battery dies overnight even when new',
    likelyCause: 'Parasitic current draw from stuck relay, module, or aftermarket wiring.',
    recommendedService: 'AGM Batteries & Parasitic Drain',
  },
  {
    symptom: 'Multiple warning lights (ABS, Traction, CEL)',
    likelyCause: 'Wheel speed sensor, CAN-bus drop, or low reference voltage.',
    recommendedService: 'ECU, CAN-Bus & OBD-II Diagnostics',
  },
];

export const DOORSTEP_STEPS = [
  {
    step: '01',
    title: 'Call or Request Dispatch',
    description:
      'Share your vehicle year/make/model, electrical symptoms, and Toronto/GTA address. Speak directly with Rajkumar Pandian for an upfront diagnostic estimate.',
  },
  {
    step: '02',
    title: 'Mobile Electrical Van Arrives',
    description:
      'Our stocked mobile workshop arrives at your driveway, condo parking, office lot, or roadside—saving you expensive tow truck fees and shop waitlists.',
  },
  {
    step: '03',
    title: 'Pinpoint Testing & OEM Part Install',
    description:
      'We test before replacing—verifying circuits with digital multimeters and OBD scanners, then installing OEM-grade parts carried right on board.',
  },
  {
    step: '04',
    title: 'Load-Tested & Back on the Road',
    description:
      'Every repair undergoes full charging, cranking, and fault-code verification before handover, backed by clear parts & workmanship warranty.',
  },
];

export const AUTO_PARTS_CATALOG = [
  {
    id: 'part-alternators',
    category: 'Charging & Starting',
    name: 'OEM-Spec High-Output Alternators',
    partCode: 'RE-ALT-130A / 220A',
    compatibility: 'Honda, Toyota, Ford, GM, Hyundai, BMW & Commercial Vans',
    warranty: '2-Year Replacement Warranty',
    image: '/images/part-alternator.svg',
    description:
      'Bench-tested alternators built with copper-wound stators and sealed bearings designed to survive harsh Ontario winter cold starts.',
  },
  {
    id: 'part-starters',
    category: 'Charging & Starting',
    name: 'Permanent-Magnet Gear Reduction Starters',
    partCode: 'RE-STR-PMGR',
    compatibility: 'Domestic, Japanese, Korean & European Passenger Vehicles',
    warranty: '2-Year Replacement Warranty',
    image: '/images/part-starter.svg',
    description:
      'High-torque starter assemblies engineered for fast cold-weather cranking and reliable solenoid engagement.',
  },
  {
    id: 'part-agm-battery',
    category: 'Batteries & Power',
    name: 'Heavy-Duty AGM & EFB Automotive Batteries',
    partCode: 'RE-BAT-AGM48 / 94R',
    compatibility: 'Start-Stop Vehicles, SUVs, Sedans & Work Trucks (650–900 CCA)',
    warranty: '36-Month Free Replacement',
    image: '/images/part-battery.svg',
    description:
      'Vibration-resistant Absorbed Glass Mat batteries delivering dependable reserve capacity for heated seats, cameras, and sub-zero mornings.',
  },
  {
    id: 'part-ignition',
    category: 'Ignition & Sensors',
    name: 'Direct Ignition Coils & Iridium Spark Plugs',
    partCode: 'RE-IGN-COIL04',
    compatibility: '4-Cyl, V6 & V8 Gasoline Direct Injection Engines',
    warranty: '18-Month Warranty',
    image: '/images/part-ignition.svg',
    description:
      'Precision epoxy-sealed coil-on-plug units paired with laser-iridium plugs to restore smooth idle, fuel economy, and crisp throttle response.',
  },
  {
    id: 'part-sensors',
    category: 'Ignition & Sensors',
    name: 'ABS, Crankshaft, Cam & O2 Sensors',
    partCode: 'RE-SEN-OEM',
    compatibility: 'Full Line OEM-Matched Engine & Chassis Sensors',
    warranty: '12-Month Warranty',
    image: '/images/part-sensors.svg',
    description:
      'Exact-fit magnetic & Hall-effect sensors, MAF meters, and wideband oxygen sensors calibrated to factory ECU voltage curves.',
  },
  {
    id: 'part-lighting-relays',
    category: 'Lighting & Wiring',
    name: 'LED Headlight Modules, Relays & Wiring Kits',
    partCode: 'RE-LGT-MOD',
    compatibility: 'Universal Relays, Maxi Fuses & Vehicle-Specific Headlamps',
    warranty: '12-Month Warranty',
    image: '/images/part-lighting.svg',
    description:
      'DOT-compliant LED projector assemblies, HID ballasts, weatherproof Deutsch connectors, and high-amp automotive relays.',
  },
];

export const CLIENT_SEGMENTS = [
  {
    title: 'Toronto Homeowners & Daily Commuters',
    detail: 'No-start rescue right in your driveway or condo garage before the morning commute.',
  },
  {
    title: 'Rideshare & Delivery Drivers',
    detail: 'Priority same-day turnaround so Uber, Lyft, and courier drivers lose zero earning days.',
  },
  {
    title: 'Commercial Fleets & Service Vans',
    detail: 'Preventive electrical audits, heavy-duty alternators, and dual-battery setups for GTA work vans.',
  },
  {
    title: 'Local Garages & Used Auto Dealers',
    detail: 'Wholesale OEM electrical parts sourcing and tough CAN-bus / parasitic drain sublet diagnostics.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    name: 'Marcus T.',
    location: 'Scarborough, ON',
    vehicle: '2019 Honda CR-V',
    service: 'Doorstep Alternator & Battery Replacement',
    quote:
      'My CR-V died in my driveway near Sheppard & Brimley before work. Rajkumar arrived within the hour, confirmed the alternator diode had failed instead of guessing, and had a new OEM unit installed right outside my house.',
  },
  {
    name: 'Harpreet S.',
    location: 'Markham, ON',
    vehicle: '2021 Ford Transit Fleet Van',
    service: 'Parasitic Drain & Wiring Harness Repair',
    quote:
      'Two shops told us our delivery van needed a whole new body control module. Raj Electrical traced a corroded rear harness wire in 40 minutes and saved our fleet over $1,400.',
  },
  {
    name: 'Elena V.',
    location: 'North York, ON',
    vehicle: '2018 Toyota Camry',
    service: 'Starter Motor & Ignition Diagnostics',
    quote:
      'Super clean, honest, and transparent pricing. They brought the starter part directly to my office parking lot, tested the relay circuit first, and finished before my shift ended.',
  },
];

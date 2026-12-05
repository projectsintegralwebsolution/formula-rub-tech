export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductMaterialDetail {
  name: string;
  grade: string;
  desc: string;
}

export interface ProductApplicationDetail {
  title: string;
  desc: string;
  industry: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDesc: string;
  fullDesc: string;
  detailedOverview: string[];
  image: string;
  categoryIcon: string;
  tagline: string;
  hardnessRange: string;
  standardSizes: string;
  specifications: ProductSpecification[];
  materials: string[];
  materialDetails: ProductMaterialDetail[];
  applications: string[];
  applicationsList: ProductApplicationDetail[];
  features: string[];
  customTooling: string;
  faqs: ProductFaq[];
  relatedSlugs: string[];
}

export const productsData: Product[] = [
  {
    id: "o-rings",
    name: "Rubber O-Rings",
    slug: "rubber-o-rings",
    tagline: "Precision Molded Elastomeric Loop Seals for High & Low Pressure Sealing",
    shortDesc: "Precision molded elastomeric loop seals engineered for reliable static and dynamic fluid sealing across high and low pressure systems.",
    fullDesc: "Our high-precision rubber O-rings provide dependable sealing barriers across hydraulic and pneumatic assemblies. Manufactured in tight dimensional tolerances to prevent fluid and gas leakage under variable operating conditions.",
    detailedOverview: [
      "Formula Rub Tech manufactures precision-engineered elastomeric O-rings designed for demanding industrial fluid containment. Molded under high-tonnage hydraulic compression with micron-level tooling tolerances, our O-rings maintain elastic memory and continuous contact pressure across mating surfaces.",
      "Whether deployed in high-pressure hydraulic cylinders, chemical transfer pumps, pneumatic actuators, or automotive fuel circuits, our O-rings prevent fluid escape and exclude foreign particulate under continuous dynamic stroke and static clamp loads.",
      "We compound and vulcanize 8 specialized polymers in-house, enabling precise matching to chemical exposure, durometer hardness (40–90 Shore A), and extreme operating temperatures from -50°C to +250°C."
    ],
    image: "/images/rubber-o-rings.jpg",
    categoryIcon: "Disc",
    hardnessRange: "40 to 90 Shore A",
    standardSizes: "AS568, BS 1806, Metric (ISO 3601), and Custom Non-Standard Tooling",
    specifications: [
      { label: "Dimensional Standards", value: "AS568, BS 1806, DIN 3771, Metric ISO 3601" },
      { label: "Hardness Range", value: "40 – 90 Shore A (±5 tolerance)" },
      { label: "Operating Temperature", value: "-50°C to +250°C (compound dependent)" },
      { label: "Pressure Rating", value: "Up to 350 bar (with backup rings in dynamic sealing)" },
      { label: "Manufacturing Method", value: "High-tonnage multi-cavity hydraulic compression moulding" },
      { label: "Tooling Capabilities", value: "Micro-miniature (ID < 1mm) to large diameter (> 1000mm) continuous loops" }
    ],
    materials: ["NBR", "Silicone", "EPDM", "Viton / FKM", "Neoprene", "Natural Rubber"],
    materialDetails: [
      { name: "Nitrile Rubber (NBR)", grade: "70 / 80 / 90 Shore A", desc: "Premier oil, fuel, and petroleum hydraulic fluid resistance. Excellent abrasion and compression set resistance." },
      { name: "Viton / FKM", grade: "75 / 80 Shore A", desc: "Immunity to aggressive industrial chemicals, synthetic oils, concentrated acids, and high heat up to +220°C." },
      { name: "Silicone (VMQ)", grade: "40 to 80 Shore A", desc: "Broad thermal band (-50°C to +200°C), exceptional dielectric insulation, and inert non-toxic properties." },
      { name: "EPDM", grade: "60 / 70 Shore A", desc: "Unmatched resistance to steam, boiling water, outdoor UV weathering, ozone, and glycol brake fluids." },
      { name: "Neoprene (CR)", grade: "60 / 70 Shore A", desc: "Balanced resistance to mild oils, outdoor weathering, mechanical flex fatigue, and self-extinguishing flame properties." }
    ],
    applications: ["Hydraulic Cylinders", "Pumps & Valves", "Automotive Fuel Lines", "Pneumatic Tools"],
    applicationsList: [
      { title: "Hydraulic Presses & Cylinders", desc: "Provides high-pressure fluid retention around cylinder rod caps and piston glands.", industry: "Industrial Hydraulics" },
      { title: "Pumps & Metering Valves", desc: "Dynamic and static sealing against aggressive solvents, fuels, water, and slurries.", industry: "Process Engineering" },
      { title: "Automotive Fuel & Cooling Systems", desc: "Leak-free interfaces across fuel injection rails, oil filter housings, and radiator couplings.", industry: "Automotive" },
      { title: "Pneumatic Cylinders & Regulators", desc: "Low breakout friction reciprocating air seals ensuring zero pressure loss across automated actuators.", industry: "Pneumatics" }
    ],
    features: [
      "Flash-free parting lines for reliable zero-leak sealing",
      "Wide durometer selection from soft 40 Shore A to rigid 90 Shore A",
      "Strict compound traceability and batch repeatability",
      "Custom non-standard internal diameters and cross-sectional tooling ready"
    ],
    customTooling: "Direct tooling machining from customer CAD drawings or physical component samples. In-house mold fabrication enables rapid prototype sampling and high-volume multi-cavity production.",
    faqs: [
      { question: "What dimensional standards do you manufacture O-rings in?", answer: "We manufacture standard imperial O-rings (AS568, BS 1806) and metric O-rings (ISO 3601, DIN 3771), as well as completely custom non-standard cross-sections and large diameter seals." },
      { question: "How do I choose between Nitrile (NBR) and Viton (FKM) for my O-rings?", answer: "Nitrile is the most cost-effective solution for standard mineral oils, greases, and hydraulic fluids up to 100°C. Viton is recommended for aggressive synthetic fluids, high-octane fuels, strong acids, or operating temperatures exceeding 120°C up to 220°C." },
      { question: "Can Formula Rub Tech develop custom O-ring sizes not found in standard tables?", answer: "Yes. Our in-house toolroom machines custom molds for specialized inner diameters and non-standard cord thicknesses within short lead times." },
      { question: "What is your Shore A hardness tolerance for molded O-rings?", answer: "Our standard compounding produces durometers within ±5 Shore A tolerance, verified using calibrated digital Shore A hardness testers according to ISO standards." }
    ],
    relatedSlugs: ["rubber-gaskets", "rubber-u-seals", "rubber-diaphragms"]
  },
  {
    id: "gaskets",
    name: "Rubber Gaskets",
    slug: "rubber-gaskets",
    tagline: "Custom Molded & Precision Cut Flat/Flanged Gaskets for Leak-Proof Mating",
    shortDesc: "Custom-cut and molded flat and flanged gaskets designed for leak-proof mating between industrial pipe flanges, enclosures, and casings.",
    fullDesc: "Formula Rub Tech manufactures industrial rubber gaskets built to withstand mechanical clamping pressure and aggressive fluids. Ideal for flange joints, electrical panels, and pipe connections.",
    detailedOverview: [
      "Industrial piping networks, pressure vessels, and equipment enclosures demand gaskets that achieve high compressive recovery without creep relaxation. Formula Rub Tech manufactures molded and die-cut elastomeric gaskets engineered to bridge flange surface imperfections and maintain continuous contact pressure.",
      "Our gasket range encompasses standard ANSI/ASME full-face and ring gaskets, custom bolt-hole geometries, heat exchanger channeled profiles, and tongue-and-groove enclosure seals.",
      "Each formulation is compounded to prevent embrittlement, fluid penetration, and stress relaxation under fluctuating line pressures and thermal cycling."
    ],
    image: "/images/rubber-gaskets.jpg",
    categoryIcon: "Maximize2",
    hardnessRange: "45 to 80 Shore A",
    standardSizes: "ANSI B16.21, DIN EN 1514, JIS, and Custom Engineering Drawings",
    specifications: [
      { label: "Profile Types", value: "Full-face with bolt holes, raised-face ring gaskets, custom ribbed profiles" },
      { label: "Thickness Range", value: "0.5mm to 25mm (solid & fabric-inserted)" },
      { label: "Dimensional Standards", value: "ANSI/ASME B16.21, DIN 2690, BS 4865, and custom drawings" },
      { label: "Hardness Range", value: "45 – 80 Shore A" },
      { label: "Reinforcement Options", value: "Homogeneous rubber, cotton/nylon fabric insertion, metal-bonded inserts" },
      { label: "Sealing Media", value: "Industrial water, steam, fuels, hydrocarbons, acids, gases" }
    ],
    materials: ["EPDM", "Neoprene", "Natural Rubber", "Silicone", "Nitrile (NBR)", "Viton"],
    materialDetails: [
      { name: "EPDM", grade: "65 Shore A", desc: "Exceptional resistance to hot water, steam, atmospheric ozone, weather exposure, and diluted alkalis." },
      { name: "Neoprene (CR)", grade: "60 / 70 Shore A", desc: "Excellent mechanical resilience with moderate oil and weather resistance for outdoor industrial casing joints." },
      { name: "Nitrile (NBR)", grade: "70 Shore A", desc: "Impermeable to petroleum oils, diesel, kerosene, and hydraulic oils in engine blocks and pipeline flanges." },
      { name: "Silicone (VMQ)", grade: "50 / 60 Shore A", desc: "High temperature flexibility and clean sealing for electrical enclosures, lighting fixtures, and food processing lines." },
      { name: "Viton / FKM", grade: "75 Shore A", desc: "Heavy chemical resistance against aromatic solvents and extreme process temperatures." }
    ],
    applications: ["Pipeline Flanges", "Heat Exchangers", "Electrical Enclosures", "Engine Manifolds"],
    applicationsList: [
      { title: "Industrial Pipeline Flanges", desc: "Bolted pipe flange gaskets accommodating flange face warpage under high clamping torque.", industry: "Process Piping" },
      { title: "Electrical Cabinets & IP Enclosures", desc: "Continuous dust-tight and rain-tight peripheral gaskets securing outdoor control kiosks.", industry: "Electrical & Power" },
      { title: "Heat Exchangers & Vessels", desc: "Multi-port channeled gaskets resisting thermal cycling across cooling and steam circuits.", industry: "Heavy Engineering" },
      { title: "Engine & Compressor Casings", desc: "Oil-pan and manifold gaskets preventing lubricant leakage under engine vibrations.", industry: "Automotive & Machinery" }
    ],
    features: [
      "High compression recovery preventing bolt loosening",
      "Custom laser-cut, waterjet-cut, or precision compression molded geometries",
      "Optional fabric insertion for higher tear and blowout resistance",
      "Accurate pitch circle diameter (PCD) and bolt-hole spacing"
    ],
    customTooling: "Fabricated directly from CAD DWG/DXF files, physical flange samples, or custom engineer sketches with zero limitation on bolt configurations or outer geometries.",
    faqs: [
      { question: "What is the difference between molded and cut gaskets?", answer: "Cut gaskets are stamped or CNC-cut from calendered rubber sheeting, ideal for flat faces and rapid low-cost production. Molded gaskets are produced in high-pressure compression molds, allowing 3D sealing beads, ribs, and contoured cross-sections." },
      { question: "Do you supply fabric-inserted rubber gaskets?", answer: "Yes, we produce gaskets with nylon or cotton fabric reinforcement embedded within the elastomeric matrix to dramatically enhance tear resistance and prevent extrusion under high bolt torques." },
      { question: "Can you produce gaskets with custom bolt-hole patterns?", answer: "Yes, our CNC and die fabrication handles non-standard pitch circle diameters (PCD) and custom port configurations according to customer technical drawings." }
    ],
    relatedSlugs: ["rubber-o-rings", "rubber-sheets", "rubber-profiles"]
  },
  {
    id: "u-seals",
    name: "Rubber U-Seals",
    slug: "rubber-u-seals",
    tagline: "Hydraulic & Pneumatic Piston / Rod U-Cup Seals with Self-Energizing Lips",
    shortDesc: "Asymmetrical and symmetrical U-cup seals designed for reciprocating rod and piston applications in hydraulic and pneumatic equipment.",
    fullDesc: "Engineered with optimized lip geometries, our rubber U-seals ensure minimal friction and maximum lip energization under pressure, preventing fluid bypass in moving cylinder assemblies.",
    detailedOverview: [
      "Hydraulic and pneumatic cylinders rely on U-cup seals to prevent fluid bypass while reciprocating continuously under pressure. Formula Rub Tech engineers precision-molded U-seals with flexible sealing lips that flare outward under hydraulic pressure, forming a tighter dynamic barrier as system pressure rises.",
      "We produce symmetrical U-cups for dual-purpose rod and piston applications, as well as specialized asymmetrical variants with optimized dynamic lip cross-sections for reduced breakout friction and long service lifespans.",
      "Our in-house compounding controls durometer hardness and lubricity additives to ensure smooth cylinder movement, minimal stick-slip, and superior abrasion resistance."
    ],
    image: "/images/rubber-u-seals.jpg",
    categoryIcon: "Shield",
    hardnessRange: "70 to 90 Shore A",
    standardSizes: "Metric & Imperial Rod/Piston Bore Dimensions",
    specifications: [
      { label: "Lip Configurations", value: "Symmetrical, Asymmetrical Rod Lip, Asymmetrical Piston Lip" },
      { label: "Operating Pressure", value: "Up to 250 bar (higher with anti-extrusion backup rings)" },
      { label: "Linear Velocity", value: "Up to 0.5 m/s reciprocating speed" },
      { label: "Hardness Range", value: "70 – 90 Shore A" },
      { label: "Compatible Media", value: "Mineral hydraulic oils, water-glycol fluids, compressed air" },
      { label: "Tooling Capability", value: "Custom inner/outer diameters matched to cylinder gland dimensions" }
    ],
    materials: ["NBR", "Polyurethane / PU", "Viton / FKM", "Neoprene"],
    materialDetails: [
      { name: "Nitrile Rubber (NBR)", grade: "80 / 90 Shore A", desc: "High wear resistance, low compression set, and dependable sealing in standard mineral oil hydraulic circuits." },
      { name: "Viton / FKM", grade: "80 / 85 Shore A", desc: "High temperature tolerance up to +200°C and compatibility with synthetic hydraulic fluids and aggressive chemicals." },
      { name: "Polyurethane", grade: "90 Shore A", desc: "Exceptional tensile strength, tear resistance, and supreme abrasion endurance for heavy construction cylinder pistons." }
    ],
    applications: ["Hydraulic Press Rods", "Pneumatic Cylinders", "Linear Actuators", "Pressurized Pistons"],
    applicationsList: [
      { title: "Hydraulic Cylinder Rods", desc: "Dynamic sealing on chrome-plated reciprocating rods preventing hydraulic fluid weeping.", industry: "Hydraulic Machinery" },
      { title: "Heavy Hydraulic Pistons", desc: "Bidirectional or single-acting piston head sealing maintaining force transmission under high pressure.", industry: "Industrial Machinery" },
      { title: "Pneumatic Actuators", desc: "Low-friction air sealing ensuring fast cycle rates and minimal air loss in automation lines.", industry: "Factory Automation" },
      { title: "Hydraulic Lift & Jack Rams", desc: "Heavy deadweight holding seals preventing drift under sustained static load.", industry: "Lifting & Material Handling" }
    ],
    features: [
      "Self-energizing lip flare with pressure-proportional sealing force",
      "Low dynamic friction preventing cylinder stick-slip",
      "High extrusion resistance under pressure spikes",
      "Compatible with ISO standard hydraulic cylinder gland grooves"
    ],
    customTooling: "Manufactured to exact rod diameter, bore diameter, and groove width dimensions. Custom lip angles and back-bevel geometries are formulated for specific stroke speeds and pressures.",
    faqs: [
      { question: "How does a U-seal energize under pressure?", answer: "The U-shaped cross section channels hydraulic or pneumatic fluid into the interior groove, forcing the flexible sealing lips outward against the cylinder bore and rod surface for a tighter seal." },
      { question: "Can Formula Rub Tech match obsolete or non-standard cylinder U-cup dimensions?", answer: "Yes, our engineering desk measures physical samples or works from CAD drawings to machine dedicated tooling for non-standard imported or legacy hydraulic rams." }
    ],
    relatedSlugs: ["rubber-o-rings", "rubber-bellows", "rubber-diaphragms"]
  },
  {
    id: "bellows",
    name: "Rubber Bellows",
    slug: "rubber-bellows",
    tagline: "Flexible Convoluted Dust Boots & Protective Expansion Sleeves",
    shortDesc: "Flexible convoluted expansion boots protecting reciprocating shafts, linkages, and joints from dust, oil, and atmospheric debris.",
    fullDesc: "Formula Rub Tech rubber bellows provide dynamic dust and environmental shielding while accommodating angular misalignment, thermal expansion, and mechanical stroke.",
    detailedOverview: [
      "Reciprocating machinery shafts, ball joints, steering linkages, and fluid expansion couplings require flexible protective boots that contract, extend, and flex without tearing or fatigue. Formula Rub Tech manufactures high-resilience rubber bellows engineered with multi-convolution walls.",
      "Our bellows seal out abrasive airborne dust, moisture, corrosive chemicals, and road grime, while containing vital internal lubricants around precision ball joints and linear guide shafts.",
      "Available in cylindrical, tapered, rectangular, and oval convoluted shapes, each bellow is molded using polymers chosen for dynamic flex-fatigue life and environmental durability."
    ],
    image: "/images/rubber-bellows.jpg",
    categoryIcon: "Layers",
    hardnessRange: "40 to 70 Shore A",
    standardSizes: "Custom Stroke Lengths, End Collars from 10mm to 300mm ID",
    specifications: [
      { label: "Convolution Geometries", value: "Single convolution, multi-convolution (up to 12 folds), tapered, rectangular" },
      { label: "End Collar Configurations", value: "Cylindrical clamp collars, beaded lip ends, flanged mounting faces" },
      { label: "Stroke Ratio", value: "High expansion to compressed length ratios (up to 4:1)" },
      { label: "Hardness Range", value: "40 – 70 Shore A" },
      { label: "Operating Temperature", value: "-45°C to +200°C (Silicone / EPDM / NBR)" },
      { label: "Resistance", value: "Ozone, UV, petroleum oils, grease, dynamic flex cracking" }
    ],
    materials: ["Silicone", "EPDM", "Neoprene", "Nitrile (NBR)", "Natural Rubber"],
    materialDetails: [
      { name: "Neoprene (CR)", grade: "55 / 65 Shore A", desc: "Industry standard for automotive steering rack boots and outdoor machinery joints balancing flex life and weather resistance." },
      { name: "Silicone (VMQ)", grade: "45 / 55 Shore A", desc: "Extreme high and low temperature applications, hot exhaust flex sleeves, and clean food/pharmaceutical boots." },
      { name: "Nitrile (NBR)", grade: "60 Shore A", desc: "Continuous contact with lubricating grease, hydraulic oil spray, and diesel fuel." },
      { name: "EPDM", grade: "60 Shore A", desc: "Long-term outdoor exposure to sunlight, UV radiation, rain, and atmospheric ozone." }
    ],
    applications: ["Automotive Steering Racks", "Mechanical Couplings", "Expansion Joints", "Machine Tool Guides"],
    applicationsList: [
      { title: "Automotive Steering & Suspension", desc: "Steering rack boots and CV joint covers containing grease and blocking road dirt.", industry: "Automotive" },
      { title: "Industrial Pipe Expansion Joints", desc: "Absorbing thermal elongation, vibration, and pipe misalignments in fluid transfer mains.", industry: "Process Piping" },
      { title: "Machine Tool Linear Rails", desc: "Shielding ball screws and precision linear slides from flying metal chips and coolant.", industry: "Machine Tools" },
      { title: "Pneumatic & Electrical Conduits", desc: "Flexible pass-through conduits accommodating robotic arm movement.", industry: "Industrial Automation" }
    ],
    features: [
      "Multi-convolution folding offering high flex fatigue lifespan",
      "Reinforced collar necks for secure hose-clamp tightening",
      "Uniform wall thickness preventing thin spots during extension",
      "High tear and puncture resistance"
    ],
    customTooling: "Tooling engineered around customer-specified minimum compressed height, maximum stroke extension, collar IDs, and working angular deflection.",
    faqs: [
      { question: "How do you calculate the required convolution geometry for a bellow?", answer: "We calculate the number and pitch of convolutions based on your stroke requirement, minimum collapsed space available, collar mounting diameters, and operating frequency." },
      { question: "Can your bellows withstand continuous outdoor sunlight without cracking?", answer: "Yes. Compounding with EPDM or Neoprene provides high ozone and UV resistance, preventing surface crazing and cracking under years of sunlight exposure." }
    ],
    relatedSlugs: ["rubber-profiles", "anti-vibrators-mounts", "rubber-u-seals"]
  },
  {
    id: "profiles",
    name: "Rubber Profiles",
    slug: "rubber-profiles",
    tagline: "Continuous Extruded Solid & Sponge Rubber Profiles, Channels & D-Sections",
    shortDesc: "Continuous extruded solid and sponge rubber profiles, channels, D-sections, and custom door/window sealing strips.",
    fullDesc: "Produced using our continuous extrusion lines, our custom rubber profiles deliver uniform cross-sections and consistent elasticity for weather-stripping, panel edge protection, and cabinet sealing.",
    detailedOverview: [
      "Formula Rub Tech operates continuous rubber extrusion lines equipped with precise die tooling and vulcanization tunnels. We produce solid and sponge elastomeric profiles, glazing channels, P-strips, D-sections, U-channels, and complex multi-lip custom shapes in continuous coil lengths.",
      "Our extruded profiles are widely installed on electrical control kiosks, architectural curtain walls, railway coaches, automotive doors, cold storage rooms, and industrial machinery enclosures.",
      "By tightly monitoring extrusion die swell, draw down, and cure temperatures, we ensure uniform wall thickness, consistent cross-sectional geometries, and smooth surface finishes across thousands of meters."
    ],
    image: "/images/rubber-profiles.jpg",
    categoryIcon: "Spline",
    hardnessRange: "30 Shore A (Sponge) to 80 Shore A (Solid)",
    standardSizes: "U-Channels, D-Sections, P-Profiles, Lip Seals, Custom Extrusion Dies",
    specifications: [
      { label: "Profile Types", value: "Solid rubber channels, cellular sponge rubber, co-extruded dual-hardness profiles" },
      { label: "Cross-Section Shapes", value: "U-channels, D-sections, P-profiles, square/rectangular strips, hollow bulb seals" },
      { label: "Supply Format", value: "Continuous coils (50m, 100m), cut-to-length strips, vulcanized corner frames" },
      { label: "Hardness Range", value: "30 Shore A (sponge/foam) to 80 Shore A (dense solid)" },
      { label: "Dimensional Tolerance", value: "Conforming to DIN 7715 / ISO 3302-1 Class E2" },
      { label: "Joining Options", value: "Corner vulcanization, 45-degree miter bonding for continuous gasket frames" }
    ],
    materials: ["EPDM", "Natural Rubber", "Silicone", "Neoprene", "Nitrile"],
    materialDetails: [
      { name: "EPDM", grade: "60 / 70 Shore A", desc: "Top choice for outdoor weather-stripping, electrical cabinet door seals, and building glazing due to outstanding UV/ozone resistance." },
      { name: "Silicone (VMQ)", grade: "50 / 60 Shore A", desc: "Thermal stability for autoclave door gaskets, oven door seals, and high-temperature illumination housing strips." },
      { name: "Neoprene (CR)", grade: "60 Shore A", desc: "Marine window channels and railway carriage seals requiring flame retardancy and resistance to saltwater." },
      { name: "Nitrile (NBR)", grade: "65 Shore A", desc: "Machine enclosure strips subjected to oil coolant mist and petroleum lubricants." }
    ],
    applications: ["Control Panel Doors", "Automotive Windows", "Cold Storage Seals", "Architectural Glazing"],
    applicationsList: [
      { title: "Electrical Control Cabinets", desc: "Hollow D-bulb and clip-on U-seals providing IP65/IP66 ingress protection on hinged doors.", industry: "Electrical & Power" },
      { title: "Architectural Windows & Glazing", desc: "Continuous EPDM locking channels securing glass panes into aluminum framework.", industry: "Construction" },
      { title: "Cold Storage & Refrigeration Doors", desc: "Low-temperature sponge seals preventing chilled air thermal leakage around heavy walk-in doors.", industry: "Refrigeration" },
      { title: "Automotive & Railway Body Seals", desc: "Windshield weather-strips, trunk seals, and passenger window guidance channels.", industry: "Transportation" }
    ],
    features: [
      "Consistent cross-sectional profile over long continuous extrusion runs",
      "Excellent compression recovery for repeated door opening/closing cycles",
      "Available with self-gripping metal carrier or adhesive backing options",
      "In-house wire EDM die fabrication for custom profile geometry"
    ],
    customTooling: "In-house toolroom cuts custom extrusion dies directly from customer CAD drawings or physical cross-section samples, enabling sample runs within days.",
    faqs: [
      { question: "Can you supply sponge or foam rubber profiles?", answer: "Yes, we produce closed-cell EPDM and silicone sponge profiles that offer soft closing forces and high thermal insulation for lightweight doors and sensitive lids." },
      { question: "What lengths are extruded profiles supplied in?", answer: "We supply profiles in continuous coils of 25m, 50m, 100m or precision cut to your exact required linear lengths." },
      { question: "Can you supply corner-joined continuous rectangular gasket frames?", answer: "Yes, we perform 90-degree corner vulcanization to supply complete leak-free rectangular gasket loops for doors and hatches." }
    ],
    relatedSlugs: ["rubber-gaskets", "rubber-sheets", "rubber-bellows"]
  },
  {
    id: "anti-vibrators",
    name: "Anti-Vibrators & Mounts",
    slug: "anti-vibrators-mounts",
    tagline: "Heavy-Duty Vibration Isolators, Rubber-to-Metal Mounts & Machine Footings",
    shortDesc: "Heavy-duty vibration isolation pads, rubber bushes, and dampeners reducing structural shock and mechanical noise transmission.",
    fullDesc: "Formulated with high-damping elastomeric matrices, our anti-vibration mountings effectively attenuate cyclic oscillation and isolate rotating machinery from supporting frameworks.",
    detailedOverview: [
      "Rotating and reciprocating heavy machinery such as diesel generator sets, air compressors, industrial stamping presses, and HVAC chillers generate destructive structural vibrations and acoustic noise. Formula Rub Tech manufactures high-damping elastomeric anti-vibrators and rubber-to-metal bonded mounts.",
      "Our anti-vibration mounts isolate mechanical frequencies, prevent structural cracking in concrete foundations, and protect sensitive electronic control units from harmonic shock.",
      "Using specialized elastomer compounding and rigorous metal surface chemical bonding agents, we ensure high shear and compressive load ratings without delamination."
    ],
    image: "/images/anti-vibrators.jpg",
    categoryIcon: "Activity",
    hardnessRange: "45 to 75 Shore A",
    standardSizes: "Cylindrical Bobbins, Bell Mounts, Sandwich Mountings, Bushings, Flanged Mounts",
    specifications: [
      { label: "Mounting Configurations", value: "Male-Male studs, Male-Female studs, Female-Female bobbins, bell type, sandwich pads" },
      { label: "Hardware Materials", value: "Mild steel (zinc electroplated), stainless steel (SS304/SS316)" },
      { label: "Static Load Capacity", value: "From 10 kg up to 5,000 kg per mounting point" },
      { label: "Hardness Range", value: "45 – 75 Shore A (tuned to machine excitation frequency)" },
      { label: "Bonding Strength", value: "Meets ASTM D429 rubber-to-metal vulcanization bonding standards" },
      { label: "Vibration Attenuation", value: "Up to 85–95% harmonic isolation at rated frequencies" }
    ],
    materials: ["Natural Rubber (NR)", "Neoprene (CR)", "SBR", "EPDM", "Nitrile (NBR)"],
    materialDetails: [
      { name: "Natural Rubber (NR)", grade: "50 / 60 Shore A", desc: "Premier dynamic fatigue resistance and highest internal damping capacity for heavy plant generators and compressors." },
      { name: "Neoprene (CR)", grade: "55 / 65 Shore A", desc: "Outdoor generator pads and marine installations requiring oil resistance and weathering longevity." },
      { name: "Nitrile (NBR)", grade: "60 / 70 Shore A", desc: "Machine tool feet and hydraulic pump motor skids subject to hydraulic oil splashing." },
      { name: "EPDM", grade: "60 Shore A", desc: "Rooftop HVAC chiller isolators exposed to continuous sunlight and rain." }
    ],
    applications: ["Industrial Compressors", "Generator Sets", "HVAC Units", "Engine Mountings"],
    applicationsList: [
      { title: "Diesel Generator Sets", desc: "Attenuating cyclic engine vibrations from transferring into building floors and foundations.", industry: "Power Generation" },
      { title: "Industrial Air Compressors", desc: "Damping reciprocating compressor piston shocks and eliminating acoustic cabinet resonance.", industry: "Plant Equipment" },
      { title: "Rooftop Chillers & HVAC Units", desc: "Weather-resistant isolation protecting roof structures from continuous fan vibrations.", industry: "HVAC & Facilities" },
      { title: "Machine Tool Leveling Feet", desc: "Absorbing stamping press shock and providing anti-skid floor positioning.", industry: "Metalworking" }
    ],
    features: [
      "High damping coefficient attenuating low and high-frequency harmonics",
      "Chemical primer bonding ensuring zero metal-to-rubber delamination",
      "Zinc-plated hardware resisting corrosion and outdoor rusting",
      "Available in multiple Shore A durometers to match machine resonant frequencies"
    ],
    customTooling: "Custom threaded stud lengths, bolt thread pitches (Metric & Imperial UNC/UNF), and custom load capacities engineered to specific machine weights.",
    faqs: [
      { question: "How do I determine the right anti-vibration mount for my machine?", answer: "Selection depends on the total machine weight, number of mounting points, the machine operating RPM, and whether the mount is subjected to oil or outdoor weather." },
      { question: "Are your rubber-to-metal mounts bonded during vulcanization?", answer: "Yes. The steel hardware undergoes degreasing, sandblasting, and chemical adhesive priming before rubber is vulcanized directly onto the metal under high hydraulic tonnage." }
    ],
    relatedSlugs: ["rubber-pads", "rubber-bellows", "rubber-sheets"]
  },
  {
    id: "diaphragms",
    name: "Rubber Diaphragms",
    slug: "rubber-diaphragms",
    tagline: "Homogeneous & Fabric-Reinforced Membranes for Fluid Control & Metering",
    shortDesc: "Homogeneous and fabric-reinforced flexible membranes designed for pressure sensing, metering valves, and fluid actuators.",
    fullDesc: "Engineered for rapid cyclic response and dimensional stability, our rubber diaphragms accurately isolate working fluids while transmitting hydraulic and pneumatic pressure differential without fatigue.",
    detailedOverview: [
      "Fluid metering valves, pneumatic actuators, gas regulators, and chemical dosing pumps require ultra-reliable diaphragms that flex millions of cycles without tearing, cracking, or ballooning. Formula Rub Tech manufactures high-precision rubber diaphragms.",
      "We produce homogeneous elastomeric diaphragms for ultra-sensitive low-pressure instrumentation, as well as heavy-duty fabric-reinforced diaphragms containing embedded polyester, nylon, or Nomex cloth to resist high differential pressures.",
      "Our diaphragms are available in flat, convoluted, dished, and rolling diaphragm profiles with integrated center bolt inserts or molded sealing beads."
    ],
    image: "/images/rubber-diaphragm.png",
    categoryIcon: "Cpu",
    hardnessRange: "50 to 80 Shore A",
    standardSizes: "Diameters from 20mm to 600mm, Thicknesses from 0.5mm to 8mm",
    specifications: [
      { label: "Diaphragm Types", value: "Flat disc, convoluted dish, rolling diaphragm, dished actuator cup" },
      { label: "Reinforcement Media", value: "Nylon fabric, polyester, cotton duck, Nomex (aramid), brass center studs" },
      { label: "Operating Pressure", value: "Vacuum up to 40 bar (with multi-ply fabric reinforcement)" },
      { label: "Cycle Lifespan", value: "Rated for 1,000,000+ continuous flex cycles under rated conditions" },
      { label: "Hardness Range", value: "50 – 80 Shore A" },
      { label: "Working Media", value: "Air, LPG/CNG gases, steam, water, petroleum fuels, industrial acids" }
    ],
    materials: ["Nitrile (NBR)", "Neoprene", "Silicone", "EPDM", "Viton / FKM"],
    materialDetails: [
      { name: "Nitrile (NBR)", grade: "60 / 70 Shore A", desc: "Standard for fuel injection diaphragms, oil metering pumps, and pneumatic gas regulators." },
      { name: "EPDM", grade: "65 Shore A", desc: "Water treatment valves, low-pressure steam actuators, and alkaline chemical dosing." },
      { name: "Viton / FKM", grade: "75 Shore A", desc: "Severe chemical environments, corrosive acid valves, and elevated temperatures up to +200°C." },
      { name: "Silicone (VMQ)", grade: "50 / 60 Shore A", desc: "Clean medical, food processing, and cryogenic temperature pressure sensing." }
    ],
    applications: ["Control Valves", "Diaphragm Pumps", "Gas Regulators", "Pneumatic Actuators"],
    applicationsList: [
      { title: "Industrial Control & Regulating Valves", desc: "Translating pneumatic pilot signals into valve throttling movement without air leakage.", industry: "Process Automation" },
      { title: "Air-Operated Diaphragm Pumps (AODD)", desc: "High-cycle reciprocating diaphragms transferring aggressive slurries and industrial chemicals.", industry: "Pumping Systems" },
      { title: "LPG & Natural Gas Regulators", desc: "High-sensitivity dished membranes regulating gas outlet pressure with zero gas permeation.", industry: "Gas Distribution" },
      { title: "Automotive Brake Boosters", desc: "Vacuum-assisted brake booster diaphragms delivering instant pedal power assistance.", industry: "Automotive" }
    ],
    features: [
      "Center-aligned fabric reinforcement preventing layer separation and blowout",
      "High flex-fatigue life under continuous reciprocating pulsation",
      "Precision beaded perimeter lip for leak-free clamping between valve flanges",
      "Impermeable elastomeric formulations preventing cross-contamination"
    ],
    customTooling: "Custom tooling engineered for dished convolutions, center holes, metal stud over-molding, and tailored fabric plies according to customer engineering drawings.",
    faqs: [
      { question: "Why is fabric reinforcement used in rubber diaphragms?", answer: "Fabric insertion (nylon, polyester, or Nomex) prevents ballooning, increases burst pressure ratings, and eliminates dimensional stretch while allowing the diaphragm to flex freely." },
      { question: "Can Formula Rub Tech mold rubber diaphragms with bonded metal studs?", answer: "Yes, we over-mold threaded brass or stainless steel center studs directly into the rubber diaphragm during compression vulcanization." }
    ],
    relatedSlugs: ["rubber-o-rings", "rubber-gaskets", "rubber-u-seals"]
  },
  {
    id: "sheets",
    name: "Rubber Sheets",
    slug: "rubber-sheets",
    tagline: "Industrial Grade Elastomeric Sheeting in Solid & Inserted Formats",
    shortDesc: "Industrial grade elastomeric sheeting supplied in various roll thicknesses and polymer formulations for gasketing and lining.",
    fullDesc: "Available in smooth and textured finishes, our industrial rubber sheets provide reliable floor cushioning, electrical insulation, chemical barrier lining, and raw stock for custom gasket fabrication.",
    detailedOverview: [
      "Formula Rub Tech manufactures industrial elastomeric sheeting supplied in continuous rolls and cut sheets across 8 specialized polymer formulations. Used by fabrication shops, chemical plants, electrical substations, and equipment OEMs, our sheeting serves as prime raw material for gasket die-cutting, floor cushioning, tank lining, and wear shielding.",
      "We control thickness uniformity, tensile elongation, and compound purity so our customers receive dependable, high-density sheeting free of voids, pinholes, or uncured pockets.",
      "Available in thicknesses from 1.0mm to 25mm, with options for smooth plate finish, fabric impression textured finish, or high-tensile fabric insertion."
    ],
    image: "/images/rubber-sheet.png",
    categoryIcon: "Grid",
    hardnessRange: "50 to 80 Shore A",
    standardSizes: "Roll Widths up to 1200mm / 1500mm, Thicknesses from 1mm to 25mm",
    specifications: [
      { label: "Available Thicknesses", value: "1.0mm, 1.5mm, 2.0mm, 3.0mm, 4.0mm, 5.0mm, 6.0mm up to 25mm" },
      { label: "Standard Roll Widths", value: "1000mm, 1200mm, and 1500mm" },
      { label: "Roll Lengths", value: "10m, 15m, 20m or custom cut sheets" },
      { label: "Surface Finishes", value: "Smooth plate finish on both sides, fabric impression textured non-slip finish" },
      { label: "Reinforcement Options", value: "Pure homogeneous rubber, 1-ply or 2-ply nylon/cotton insertion" },
      { label: "Hardness Range", value: "50 – 80 Shore A (±5 tolerance)" }
    ],
    materials: ["Natural Rubber", "Neoprene", "Nitrile", "EPDM", "Silicone", "SBR"],
    materialDetails: [
      { name: "Natural Rubber (NR)", grade: "60 / 65 Shore A", desc: "High elasticity, excellent tensile strength, and superior abrasion resistance for chute lining and general gaskets." },
      { name: "Nitrile (NBR)", grade: "65 / 70 Shore A", desc: "Oil and fuel resistant sheeting for workshop bench mats, petroleum gasket cutting, and oil tank covers." },
      { name: "Neoprene (CR)", grade: "65 Shore A", desc: "All-weather outdoor industrial sheeting with good resistance to aging, sunlight, and mild chemicals." },
      { name: "EPDM", grade: "65 Shore A", desc: "Weatherproof, ozone-resistant, and hot water/steam resistant sheeting for water pipes and exterior seals." },
      { name: "Silicone (VMQ)", grade: "50 / 60 Shore A", desc: "High temperature (-50°C to +200°C), food-safe, non-toxic, and high dielectric electrical insulation sheeting." },
      { name: "SBR", grade: "65 / 70 Shore A", desc: "Economical general-purpose sheeting for flange packing, water gaskets, and heavy equipment flooring." }
    ],
    applications: ["Gasket Die-Cutting", "Flange Flaps", "Floor Electrical Mats", "Tank Lining"],
    applicationsList: [
      { title: "Custom Gasket Die-Cutting", desc: "Raw material stock for punch press, waterjet, and knife-cutting of industrial pipe gaskets.", industry: "Gasket Fabrication" },
      { title: "Chemical Tank & Chute Lining", desc: "Corrosion-resistant barrier shielding steel tanks from slurry abrasion and acid attack.", industry: "Mining & Chemical" },
      { title: "Electrical Substation Floor Mats", desc: "High dielectric breakdown resistance mats safeguarding operators around high-voltage panels.", industry: "Power Distribution" },
      { title: "Machinery Skirting & Baffle Flaps", desc: "Conveyor belt side skirting containing bulk materials and dampening dust discharge.", industry: "Bulk Material Handling" }
    ],
    features: [
      "Uniform gauge thickness ensuring consistent gasket sealing",
      "High tensile strength and tear resistance across all polymer grades",
      "Available with fabric insertion for high bolt-load compression",
      "Supplied in bulk master rolls or precision sheared rectangular sheets"
    ],
    customTooling: "Custom formulations, specific Shore A durometers, custom roll widths, and pre-cut rectangular pads supplied to customer exact cutting schedules.",
    faqs: [
      { question: "What is the benefit of fabric insertion in rubber sheets?", answer: "Fabric reinforcement (cotton or nylon mesh) reduces stretching during installation, increases puncture resistance, and prevents gasket blowout under high flange pressures." },
      { question: "Can you supply cut strips or pads rather than full rolls?", answer: "Yes, our slitting and shearing equipment provides custom-width continuous strips or rectangular cut pads according to your project bill of materials." }
    ],
    relatedSlugs: ["rubber-gaskets", "rubber-pads", "anti-vibrators-mounts"]
  },
  {
    id: "pads",
    name: "Rubber Pads",
    slug: "rubber-pads",
    tagline: "Solid Elastomeric Buffer Pads, Equipment Leveling Footings & Impact Absorbers",
    shortDesc: "Molded buffer pads, machine footings, and impact-absorbing bumpers engineered for machinery stability and surface protection.",
    fullDesc: "Designed to absorb concentrated impact energy and protect structural flooring, our solid rubber pads offer long service lives even under heavy machinery deadweights and dynamic loads.",
    detailedOverview: [
      "Industrial fabrication plants, shipping docks, crane runways, and heavy manufacturing machinery endure severe kinetic impact and sustained compressive deadweights. Formula Rub Tech manufactures heavy-duty molded elastomeric buffer pads and equipment isolation blocks.",
      "Our solid rubber pads dissipate kinetic energy, cushion end-of-stroke impacts on automated transfer lines, and prevent gouging and cracking of factory concrete floors.",
      "Engineered from high-modulus elastomer matrices with exceptional abrasion resistance, our pads remain dimensionally stable without taking permanent compression set even after years of continuous heavy service."
    ],
    image: "/images/rubber-pads.jpg",
    categoryIcon: "Box",
    hardnessRange: "55 to 85 Shore A",
    standardSizes: "Square, Rectangular, and Round Molded Pads (10mm to 100mm Thickness)",
    specifications: [
      { label: "Profile Geometries", value: "Flat solid slabs, waffle textured anti-slip pads, ribbed isolation blocks, recessed bolt-hole pads" },
      { label: "Thickness Range", value: "10mm, 15mm, 20mm, 25mm, 50mm up to 100mm" },
      { label: "Compressive Load Rating", value: "Up to 80 kg/cm² working load (higher for reinforced compounds)" },
      { label: "Hardness Range", value: "55 – 85 Shore A" },
      { label: "Surface Textures", value: "Smooth, cross-ribbed waffle, diamond tread non-skid pattern" },
      { label: "Mounting Provisions", value: "Plain placement, counterbored anchor bolt holes, vulcanized steel backplates" }
    ],
    materials: ["Natural Rubber (NR)", "SBR", "Neoprene (CR)", "EPDM", "Nitrile (NBR)"],
    materialDetails: [
      { name: "Natural Rubber (NR)", grade: "60 / 70 Shore A", desc: "Premier impact absorption, high rebound resilience, and maximum toughness for machine base cushions." },
      { name: "SBR", grade: "65 / 75 Shore A", desc: "Economical high-load structural bearing pads and industrial floor deadweight buffers." },
      { name: "Neoprene (CR)", grade: "65 Shore A", desc: "Outdoor bridge bearing pads, marine dock bumpers, and grease-exposed press blocks." },
      { name: "Nitrile (NBR)", grade: "70 Shore A", desc: "Machine footings in machine shops with standing cutting fluid and oil pools." }
    ],
    applications: ["Heavy Machine Bases", "Dock Bumpers", "Equipment Levelling", "Foundation Isolation"],
    applicationsList: [
      { title: "Heavy Stamping Press Foundations", desc: "Absorbing extreme cyclic compressive shock waves and preventing sub-floor structural damage.", industry: "Metal Stamping" },
      { title: "Warehouse & Marine Loading Docks", desc: "Impact-absorbing dock bumpers shielding concrete bays from reversing truck trailers.", industry: "Logistics & Ports" },
      { title: "Overhead Crane End-Stop Bumpers", desc: "Emergency buffer blocks absorbing end-of-run carriage impact safely.", industry: "Material Handling" },
      { title: "HVAC & Transformer Base Cushions", desc: "Leveling equipment bases and eliminating low-frequency hum transmission into floors.", industry: "Plant Facilities" }
    ],
    features: [
      "Exceptional compression modulus supporting heavy static machine deadweights",
      "High shock dampening absorbing repetitive impact hammer blows",
      "Anti-skid patterned surfaces preventing machine creeping on smooth floors",
      "Counterbored mounting holes for recessed anchor bolt installation"
    ],
    customTooling: "Molded to customer-specific dimensions, custom bolt hole patterns, steel insert reinforcements, and tailored Shore A durometers.",
    faqs: [
      { question: "What is the advantage of waffle-patterned rubber pads?", answer: "The waffle pattern provides higher localized deflection under lighter equipment for better low-frequency vibration isolation, while offering non-slip friction against factory floors." },
      { question: "Can you provide rubber pads with pre-molded bolt holes?", answer: "Yes, we mold counterbored or through-holes to match your machine base anchor bolt spacing exactly." }
    ],
    relatedSlugs: ["anti-vibrators-mounts", "rubber-sheets", "rubber-bellows"]
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  // Support both standard slug and legacy alias if needed
  if (slug === "anti-vibrators") {
    return productsData.find((p) => p.slug === "anti-vibrators-mounts");
  }
  return productsData.find((p) => p.slug === slug);
}

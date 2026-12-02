// =========================================================
// 1. Bilingual Translations (English & Arabic)
// =========================================================
const I18N = {
  en: {
    pageTitle: "Phase Equilibria — Triple Point & Critical Point",
    brand: "Phase Equilibria",
    navOverview: "Overview",
    navStates: "States",
    navDiagram: "Diagram",
    navSubstances: "Substances",
    navApplications: "Real-World Applications",
    eyebrow: "Thermodynamics & Phase Diagrams",
    heroTitle: "Triple Point & Critical Point",
    heroLead: "A <strong>triple point</strong> is the unique temperature and pressure where <strong>solid, liquid, and gas</strong> coexist in equilibrium. By contrast, the <strong>critical point</strong> marks the highest temperature and pressure where distinct liquid and gas phases can exist.",
    tripleCardTitle: "Triple Point (F = 0)",
    criticalCardTitle: "Critical Point (Tc, Pc)",
    ctaExplore: "Explore Phase Diagram",
    gibbsTitle: "Gibbs’ Phase Rule",
    gibbsIntro: "Degrees of freedom (<strong>F</strong>) for a pure component (<strong>C = 1</strong>) with <strong>P</strong> phases:",
    ruleOnePhase: "<strong>1 phase (region):</strong> F = 2 (both T and P can vary independently).",
    ruleTwoPhase: "<strong>2 phases (curve):</strong> F = 1 (changing T fixes equilibrium P).",
    ruleThreePhase: "<strong>3 phases (triple point):</strong> F = 0 (completely fixed T and P).",
    statesTitle: "Characteristics of States in the P–T Schematic",
    statesSubtitle: "Each region on a pressure–temperature diagram corresponds to distinct molecular spacing, motion, and phase behavior.",
    stateSolidTitle: "Solid (Low T, Higher P)",
    stateSolidDesc: "Particles are tightly packed in a fixed lattice or rigid arrangement, vibrating around equilibrium positions with definite shape and volume.",
    stateLiquidTitle: "Liquid (Moderate T & P)",
    stateLiquidDesc: "Particles stay closely packed with strong attractions but slide past one another, keeping definite volume while taking the container’s shape.",
    stateGasTitle: "Gas / Vapor (High T, Low P)",
    stateGasDesc: "High thermal energy overcomes attractions; particles are far apart and move rapidly, expanding to fill the container at low density.",
    stateSuperTitle: "Supercritical Fluid (Above Tc & Pc)",
    stateSuperDesc: "Beyond the critical point, no boundary separates liquid and gas. It combines liquid-like density with gas-like diffusion and low viscosity.",
    explorerTitle: "Interactive P–T Phase Diagram",
    explorerSubtitle: "Choose a substance to shift the theme and plot. Click/drag the diagram, adjust the sliders, or click a value box to type exact numbers.",
    subWater: "Water (H₂O)",
    subCo2: "Carbon Dioxide (CO₂)",
    subIodine: "Iodine (I₂)",
    subNitrogen: "Nitrogen (N₂)",
    diagramPrefix: "Phase Diagram",
    btnState: "State",
    optSolid: "Solid",
    optLiquid: "Liquid",
    optGas: "Gas",
    btnDoubleState: "Coexistence (2 States)",
    optSolidLiquid: "Solid / Liquid",
    optLiquidGas: "Liquid / Gas",
    optSolidGas: "Solid / Gas",
    btnTriple: "Triple Point",
    btnCritical: "Critical Point",
    canvasHint: "Tip: Place the marker inside any state to highlight its region, on a boundary line for two coexisting phases, or on the triple point for all three.",
    currentStateLabel: "Current State:",
    tempLabel: "Temperature (°C)",
    pressLabel: "Pressure (Pa)",
    molecularViewLabel: "Molecular-Scale View",
    tableTitle: "Triple & Critical Points Across Substances",
    tableSubtitle: "Comparing characteristic phase transition points across pure substances.",
    thSubstance: "Substance",
    thTriple: "Triple Point (T, P)",
    thCritical: "Critical Point (Tc, Pc)",
    thBehavior: "Behavior at 1 atm",
    appsTitle: "Real-World Applications",
    app1Title: "1. Thermometer Calibration Cells",
    app1Desc: "Pure water’s triple point (<strong>273.16 K</strong> / <strong>0.01 °C</strong>) provides a fixed, reproducible reference in sealed glass cells for calibrating high-precision thermometers.",
    app2Title: "2. Freeze-Drying (Lyophilization)",
    app2Desc: "Lowering pressure below water’s triple point (<strong>&lt; 611.66 Pa</strong>) lets frozen water sublime straight to vapor, preserving sensitive biological and food structures.",
    app3Title: "3. Supercritical CO₂ Extraction",
    app3Desc: "Above CO₂’s critical point (<strong>31.0 °C</strong>, <strong>7.38 MPa</strong>), supercritical CO₂ dissolves nonpolar compounds cleanly without toxic organic solvents.",
    refTitle: "References",
    backTop: "Back to Top ↑",
    canvasLabels: {
      solid: "SOLID",
      liquid: "LIQUID",
      gas: "GAS (VAPOR)",
      supercritical: "SUPERCRITICAL",
      triplePoint: "Triple Point",
      criticalPoint: "Critical Point",
      xAxis: "Temperature (T)",
      yAxis: "Pressure (P)"
    },
    phases: {
      triple: ["Triple Point (3 States)", "Solid + Liquid + Gas Coexisting"],
      solid: ["Solid Phase", "Ordered Vibrating Lattice"],
      liquid: ["Liquid Phase", "Close-Packed Mobile Particles"],
      gas: ["Gas / Vapor Phase", "Fast, Widely Spaced Particles"],
      supercritical: ["Supercritical Fluid", "Dense, High-Energy Fluid"],
      solid_gas: ["Sublimation Line (2 States)", "Solid + Gas Coexisting"],
      solid_liquid: ["Fusion Line (2 States)", "Solid + Liquid Coexisting"],
      liquid_gas: ["Vaporization Line (2 States)", "Liquid + Gas Coexisting"]
    },
    tableRows: [
      ["Water (H₂O)", "0.01 °C, 611.7 Pa", "373.95 °C, 22.06 MPa", "Melts at 0 °C and boils at 100 °C; triple point is far below 1 atm."],
      ["Carbon Dioxide (CO₂)", "−56.6 °C, 518.5 kPa", "31.0 °C, 7.38 MPa", "Triple point is above 1 atm, so dry ice sublimes directly at −78.5 °C."],
      ["Iodine (I₂)", "113.7 °C, 12.1 kPa", "546.0 °C, 11.7 MPa", "Triple point is below 1 atm; melts at 113.7 °C with visible violet vapor."],
      ["Nitrogen (N₂)", "−210.0 °C, 12.53 kPa", "−147.0 °C, 3.40 MPa", "Melts at −210.0 °C and boils at −195.8 °C under standard pressure."]
    ]
  },
  ar: {
    pageTitle: "الاتزان الطوري — النقطة الثلاثية والنقطة الحرجة",
    brand: "الاتزان الطوري",
    navOverview: "نظرة عامة",
    navStates: "الأطوار",
    navDiagram: "المخطط",
    navSubstances: "المواد",
    navApplications: "تطبيقات واقعية",
    eyebrow: "الديناميكا الحرارية ومخططات الأطوار",
    heroTitle: "النقطة الثلاثية والنقطة الحرجة",
    heroLead: "<strong>النقطة الثلاثية</strong> هي الحرارة والضغط الفريدان اللذان تتعايش عندهما <strong>الحالة الصلبة والسائلة والغازية</strong> في اتزان. أما <strong>النقطة الحرجة</strong> فتمثل أعلى حرارة وضغط يمكن أن يوجد عندهما طوران متمايزان للسائل والغاز.",
    tripleCardTitle: "النقطة الثلاثية (F = 0)",
    criticalCardTitle: "النقطة الحرجة (Tc, Pc)",
    ctaExplore: "استكشف مخطط الأطوار",
    gibbsTitle: "قاعدة الطور لجيبس",
    gibbsIntro: "درجات الحرية (<strong>F</strong>) لمادة نقية (<strong>C = 1</strong>) بعدد أطوار (<strong>P</strong>):",
    ruleOnePhase: "<strong>طور واحد (منطقة):</strong> F = 2 (يمكن تغيير T و P بشكل مستقل).",
    ruleTwoPhase: "<strong>طوران (منحنى):</strong> F = 1 (تحديد T يحدد ضغط الاتزان).",
    ruleThreePhase: "<strong>ثلاثة أطوار (النقطة الثلاثية):</strong> F = 0 (ثابتة تماماً).",
    statesTitle: "خصائص الأطوار في المخطط التوضيحي (P–T)",
    statesSubtitle: "تمثل كل منطقة على مخطط الضغط والحرارة تباعداً وحركةً وخصائصَ مختلفة للجسيمات.",
    stateSolidTitle: "الصلب (حرارة منخفضة، ضغط أعلى)",
    stateSolidDesc: "تتقارب الجسيمات في بنية بلورية أو شبكة متماسكة تهتز حول مواضع ثابتة مع شكل وحجم محددان.",
    stateLiquidTitle: "السائل (حرارة وضغط متوسطان)",
    stateLiquidDesc: "تبقى الجسيمات متقاربة بتجاذب ملحوظ لكنها تنزلق فوق بعضها، فتحتفظ بحجم ثابت وتأخذ شكل الوعاء.",
    stateGasTitle: "الغاز / البخار (حرارة عالية، ضغط منخفض)",
    stateGasDesc: "تتغلب الطاقة الحرارية على قوى التجاذب؛ فتتباعد الجسيمات وتتحرك بسرعة وتملأ الوعاء بكثافة منخفضة.",
    stateSuperTitle: "المائع فوق الحرج (فوق Tc و Pc)",
    stateSuperDesc: "بعد النقطة الحرجة يزول الحد الفاصل بين السائل والغاز، فيجمع بين كثافة السوائل وانتشار وسرعة الغازات.",
    explorerTitle: "مخطط الأطوار التفاعلي (الضغط – الحرارة)",
    explorerSubtitle: "اختر مادة لتغيير السمة والمخطط. انقر أو اسحب على الرسم، أو حرّك المنزلقات، أو انقر على خانة القيمة لإدخال رقم مباشر.",
    subWater: "الماء (H₂O)",
    subCo2: "ثاني أكسيد الكربون (CO₂)",
    subIodine: "اليود (I₂)",
    subNitrogen: "النيتروجين (N₂)",
    diagramPrefix: "مخطط أطوار",
    btnState: "الحالة",
    optSolid: "صلب",
    optLiquid: "سائل",
    optGas: "غاز",
    btnDoubleState: "تعايش (طوران)",
    optSolidLiquid: "صلب / سائل",
    optLiquidGas: "سائل / غاز",
    optSolidGas: "صلب / غاز",
    btnTriple: "النقطة الثلاثية",
    btnCritical: "النقطة الحرجة",
    canvasHint: "تلميح: ضع المؤشر داخل أي طور لإبراز منطقته، أو على خط الحد الفاصل لمشاهدة طورين معاً، أو على النقطة الثلاثية للأطوار الثلاثة.",
    currentStateLabel: "الحالة الحالية:",
    tempLabel: "درجة الحرارة (°C)",
    pressLabel: "الضغط (Pa)",
    molecularViewLabel: "المنظور الجزيئي",
    tableTitle: "النقاط الثلاثية والحرجة للمواد النقية",
    tableSubtitle: "مقارنة قيم النقطة الثلاثية والنقطة الحرجة لعدد من المواد.",
    thSubstance: "المادة",
    thTriple: "النقطة الثلاثية (T, P)",
    thCritical: "النقطة الحرجة (Tc, Pc)",
    thBehavior: "السلوك عند 1 atm",
    appsTitle: "تطبيقات واقعية",
    app1Title: "1. خلايا معايرة موازين الحرارة",
    app1Desc: "توفر النقطة الثلاثية للماء النقي (<strong>273.16 K</strong> / <strong>0.01 °C</strong>) مرجعاً ثابتاً ودقيقاً في خلايا زجاجية مغلقة لمعايرة المستشعرات.",
    app2Title: "2. التجفيف بالتجميد",
    app2Desc: "خفض الضغط دون ضغط النقطة الثلاثية للماء (<strong>أقل من 611.66 Pa</strong>) يسمح بتسامي الجليد مباشرة إلى بخار دون إتلاف البنية.",
    app3Title: "3. الاستخلاص بثاني أكسيد الكربون فوق الحرج",
    app3Desc: "فوق النقطة الحرجة لـ CO₂ (<strong>31.0 °C</strong>، <strong>7.38 MPa</strong>) يعمل كمائع انتقائي نظيف دون مذيبات عضوية ضارة.",
    refTitle: "المراجع",
    backTop: "العودة إلى الأعلى ↑",
    canvasLabels: {
      solid: "صلب",
      liquid: "سائل",
      gas: "غاز (بخار)",
      supercritical: "فوق حرج",
      triplePoint: "النقطة الثلاثية",
      criticalPoint: "النقطة الحرجة",
      xAxis: "درجة الحرارة (T)",
      yAxis: "الضغط (P)"
    },
    phases: {
      triple: ["النقطة الثلاثية (3 أطوار)", "تعايش الصلب + السائل + الغاز"],
      solid: ["الطور الصلب", "شبكة منتظمة مهتزة"],
      liquid: ["الطور السائل", "جسيمات متقاربة متحركة"],
      gas: ["الطور الغازي / البخاري", "جسيمات سريعة متباعدة"],
      supercritical: ["مائع فوق حرج", "مائع كثيف عالي الطاقة"],
      solid_gas: ["منحنى التسامي (طوران)", "تعايش الصلب + الغاز"],
      solid_liquid: ["منحنى الانصهار (طوران)", "تعايش الصلب + السائل"],
      liquid_gas: ["منحنى التبخر (طوران)", "تعايش السائل + الغاز"]
    },
    tableRows: [
      ["الماء (H₂O)", "0.01 °C، 611.7 Pa", "373.95 °C، 22.06 MPa", "ينصهر عند 0 °C ويغلي عند 100 °C؛ نقطته الثلاثية دون 1 atm."],
      ["ثاني أكسيد الكربون (CO₂)", "−56.6 °C، 518.5 kPa", "31.0 °C، 7.38 MPa", "نقطته الثلاثية أعلى من 1 atm لذا يتسامى مباشرة عند −78.5 °C."],
      ["اليود (I₂)", "113.7 °C، 12.1 kPa", "546.0 °C، 11.7 MPa", "نقطته الثلاثية دون 1 atm؛ ينصهر عند 113.7 °C مع بخار بنفسجي."],
      ["النيتروجين (N₂)", "−210.0 °C، 12.53 kPa", "−147.0 °C، 3.40 MPa", "ينصهر عند −210.0 °C ويغلي عند −195.8 °C عند الضغط المعتاد."]
    ]
  }
};

// =========================================================
// 2. Substance Data (Water, CO2, Iodine, Nitrogen)
// =========================================================
const SUBSTANCES = {
  water: {
    themeClass: "theme-water",
    bgMode: "rain",
    name: { en: "Water (H₂O)", ar: "الماء (H₂O)" },
    tp: { x: 0.36, y: 0.34, tempC: 0.01, pressPa: 611.66 },
    cp: { x: 0.84, y: 0.86, tempC: 373.95, pressPa: 22064000 },
    presets: {
      solid: { x: 0.16, y: 0.68 },
      liquid: { x: 0.56, y: 0.72 },
      gas: { x: 0.65, y: 0.22 }
    },
    tRange: [-60, 420],
    pLogRange: [1, 7.6],
    fusionSlopeLeft: true,
    cardSummary: {
      en: {
        triple: "Three-phase coexistence intersection. For pure water, it occurs at 0.01 °C (273.16 K) and 611.66 Pa.",
        critical: "End of the liquid–gas vaporization curve. Beyond Tc (373.95 °C) and Pc (22.06 MPa), liquid and gas merge into a supercritical fluid."
      },
      ar: {
        triple: "تقاطع منحنيات التعايش الثلاثة. في الماء النقي تحدث عند 0.01 °C (273.16 K) وضغط 611.66 Pa.",
        critical: "نهاية منحنى التبخر بين السائل والغاز. بعدها (فوق 373.95 °C وضغط 22.06 MPa) يتكون مائع فوق حرج."
      }
    },
    notes: {
      en: {
        triple: "At 0.01 °C (273.16 K) and 611.66 Pa, solid ice, liquid water, and water vapor coexist in dynamic equilibrium.",
        solid: "Ice is stable: hydrogen bonds lock water molecules into an open hexagonal crystal lattice.",
        liquid: "Liquid water is stable: molecules stay closely packed while forming and breaking hydrogen bonds.",
        gas: "Water vapor is stable: molecules move rapidly and independently with low density.",
        supercritical: "Above 373.95 °C and 22.06 MPa, supercritical water exhibits liquid-like density and gas-like transport.",
        solid_gas: "On the sublimation boundary: solid ice and water vapor coexist directly without liquid water.",
        solid_liquid: "On the fusion boundary: solid ice and liquid water coexist at equilibrium.",
        liquid_gas: "On the vaporization boundary: liquid water and water vapor coexist at equilibrium."
      },
      ar: {
        triple: "عند 0.01 °C (273.16 K) وضغط 611.66 Pa يتعايش الجليد والماء السائل وبخار الماء في اتزان.",
        solid: "الطور الصلب مستقر: تثبت الروابط الهيدروجينية الجزيئات في شبكة بلورية.",
        liquid: "الطور السائل مستقر: تبقى الجزيئات متقاربة مع حركة مستمرة.",
        gas: "الطور الغازي مستقر: تتحرك الجزيئات بسرعة وتباعد كبير.",
        supercritical: "فوق 373.95 °C وضغط 22.06 MPa يظهر الماء كطور فوق حرج.",
        solid_gas: "على منحنى التسامي: يتعايش الجليد وبخار الماء مباشرة دون طور سائل.",
        solid_liquid: "على منحنى الانصهار: يتعايش الجليد والماء السائل في حالة اتزان.",
        liquid_gas: "على منحنى التبخر: يتعايش الماء السائل وبخار الماء في حالة اتزان."
      }
    }
  },
  co2: {
    themeClass: "theme-co2",
    bgMode: "rising_gas_teal",
    name: { en: "Carbon Dioxide (CO₂)", ar: "ثاني أكسيد الكربون (CO₂)" },
    tp: { x: 0.38, y: 0.48, tempC: -56.6, pressPa: 518500 },
    cp: { x: 0.78, y: 0.84, tempC: 31.0, pressPa: 7377000 },
    presets: {
      solid: { x: 0.16, y: 0.68 },
      liquid: { x: 0.56, y: 0.72 },
      gas: { x: 0.65, y: 0.22 }
    },
    tRange: [-110, 60],
    pLogRange: [3.8, 7.1],
    fusionSlopeLeft: false,
    cardSummary: {
      en: {
        triple: "Three-phase coexistence intersection. For CO₂, it occurs at −56.6 °C (216.55 K) and 518.5 kPa (5.12 atm).",
        critical: "End of the liquid–gas vaporization curve. Beyond Tc (31.0 °C) and Pc (7.38 MPa), CO₂ becomes a supercritical fluid."
      },
      ar: {
        triple: "تقاطع منحنيات التعايش الثلاثة. في ثاني أكسيد الكربون يحدث عند −56.6 °C وضغط 518.5 kPa.",
        critical: "نهاية منحنى التبخر بين السائل والغاز. بعدها (فوق 31.0 °C وضغط 7.38 MPa) يصبح CO₂ مائعاً فوق حرج."
      }
    },
    notes: {
      en: {
        triple: "At −56.6 °C (216.55 K) and 518.5 kPa (5.12 atm), solid dry ice, liquid CO₂, and CO₂ gas coexist.",
        solid: "Dry ice is stable: linear CO₂ molecules form a molecular solid crystal.",
        liquid: "Liquid CO₂ is stable above 5.12 atm (518.5 kPa), such as inside pressurized cylinders.",
        gas: "CO₂ gas is stable: at 1 atm, CO₂ is below its triple point and sublimes directly.",
        supercritical: "Above 31.0 °C and 7.38 MPa, supercritical CO₂ acts as a tunable solvent.",
        solid_gas: "On the sublimation boundary: dry ice sublimes directly into CO₂ gas at equilibrium.",
        solid_liquid: "On the fusion boundary: solid dry ice and liquid CO₂ coexist at equilibrium.",
        liquid_gas: "On the vaporization boundary: liquid CO₂ and CO₂ gas coexist at equilibrium."
      },
      ar: {
        triple: "عند −56.6 °C (216.55 K) وضغط 518.5 kPa يتعايش الثلج الجاف والسائل والغازي.",
        solid: "الثلج الجاف مستقر: تترتب جزيئات CO₂ في شبكة بلورية جزيئية.",
        liquid: "ثاني أكسيد الكربون السائل مستقر فوق 5.12 atm.",
        gas: "الطور الغازي مستقر: عند 1 atm يتسامى مباشرة دون انصهار.",
        supercritical: "فوق 31.0 °C وضغط 7.38 MPa يعمل CO₂ كمائع فوق حرج.",
        solid_gas: "على منحنى التسامي: يتعايش الثلج الجاف مع غاز CO₂ مباشرة.",
        solid_liquid: "على منحنى الانصهار: يتعايش الطور الصلب والسائل لـ CO₂.",
        liquid_gas: "على منحنى التبخر: يتعايش الطور السائل والغازي لـ CO₂."
      }
    }
  },
  iodine: {
    themeClass: "theme-iodine",
    bgMode: "violet_plume",
    name: { en: "Iodine (I₂)", ar: "اليود (I₂)" },
    tp: { x: 0.42, y: 0.40, tempC: 113.7, pressPa: 12100 },
    cp: { x: 0.85, y: 0.85, tempC: 546.0, pressPa: 11700000 },
    presets: {
      solid: { x: 0.16, y: 0.68 },
      liquid: { x: 0.58, y: 0.72 },
      gas: { x: 0.66, y: 0.22 }
    },
    tRange: [0, 600],
    pLogRange: [2.5, 7.3],
    fusionSlopeLeft: false,
    cardSummary: {
      en: {
        triple: "Three-phase coexistence intersection. For iodine, it occurs at 113.7 °C (386.85 K) and 12.1 kPa.",
        critical: "End of the liquid–gas vaporization curve. Beyond Tc (546.0 °C) and Pc (11.7 MPa), iodine forms a supercritical fluid."
      },
      ar: {
        triple: "تقاطع منحنيات التعايش الثلاثة. في اليود يحدث عند 113.7 °C وضغط 12.1 kPa.",
        critical: "نهاية منحنى التبخر بين السائل والغاز. بعدها (فوق 546.0 °C وضغط 11.7 MPa) يتكون مائع فوق حرج."
      }
    },
    notes: {
      en: {
        triple: "At 113.7 °C (386.85 K) and 12.1 kPa (0.12 atm), solid iodine, liquid iodine, and violet vapor coexist.",
        solid: "Solid iodine is stable: diatomic I₂ molecules pack into a dark crystalline solid.",
        liquid: "Liquid iodine is stable between 113.7 °C and its boiling point (184.3 °C at 1 atm).",
        gas: "Iodine vapor is stable: fast-moving I₂ molecules form a visible violet gas.",
        supercritical: "Above 546 °C and 11.7 MPa, liquid and vapor merge into a supercritical fluid.",
        solid_gas: "On the sublimation boundary: solid iodine and violet iodine vapor coexist.",
        solid_liquid: "On the fusion boundary: solid and liquid iodine coexist at equilibrium.",
        liquid_gas: "On the vaporization boundary: liquid iodine and iodine vapor coexist."
      },
      ar: {
        triple: "عند 113.7 °C (386.85 K) وضغط 12.1 kPa يتعايش اليود الصلب والسائل وبخاره البنفسجي.",
        solid: "اليود الصلب مستقر: جزيئات I₂ منتظمة في بنية بلورية.",
        liquid: "اليود السائل مستقر بين 113.7 °C ونقطة غليانه.",
        gas: "بخار اليود مستقر: جزيئات سريعة تمنح بخاراً بنفسجياً واضحاً.",
        supercritical: "فوق 546 °C وضغط 11.7 MPa يندمج السائل والبخار في مائع فوق حرج.",
        solid_gas: "على منحنى التسامي: يتعايش اليود الصلب وبخاره مباشرة.",
        solid_liquid: "على منحنى الانصهار: يتعايش اليود الصلب والسائل.",
        liquid_gas: "على منحنى التبخر: يتعايش اليود السائل وبخاره."
      }
    }
  },
  nitrogen: {
    themeClass: "theme-nitrogen",
    bgMode: "rising_gas_indigo",
    name: { en: "Nitrogen (N₂)", ar: "النيتروجين (N₂)" },
    tp: { x: 0.35, y: 0.38, tempC: -210.0, pressPa: 12530 },
    cp: { x: 0.82, y: 0.85, tempC: -147.0, pressPa: 3400000 },
    presets: {
      solid: { x: 0.16, y: 0.68 },
      liquid: { x: 0.55, y: 0.72 },
      gas: { x: 0.65, y: 0.22 }
    },
    tRange: [-230, -120],
    pLogRange: [2.5, 6.8],
    fusionSlopeLeft: false,
    cardSummary: {
      en: {
        triple: "Three-phase coexistence intersection. For nitrogen, it occurs at −210.0 °C (63.15 K) and 12.53 kPa.",
        critical: "End of the liquid–gas vaporization curve. Beyond Tc (−147.0 °C) and Pc (3.40 MPa), nitrogen becomes a supercritical fluid."
      },
      ar: {
        triple: "تقاطع منحنيات التعايش الثلاثة. في النيتروجين يحدث عند −210.0 °C وضغط 12.53 kPa.",
        critical: "نهاية منحنى التبخر بين السائل والغاز. بعدها (فوق −147.0 °C وضغط 3.40 MPa) يصبح مائعاً فوق حرج."
      }
    },
    notes: {
      en: {
        triple: "At −210.0 °C (63.15 K) and 12.53 kPa, solid nitrogen, liquid nitrogen, and nitrogen gas coexist.",
        solid: "Solid nitrogen is stable: N₂ molecules form a cryogenic crystalline solid below −210.0 °C.",
        liquid: "Liquid nitrogen is stable across a narrow temperature window at low pressures and used for cryogenic cooling.",
        gas: "Nitrogen gas is stable: diatomic N₂ molecules move freely at low pressure or warmer temperatures.",
        supercritical: "Above −147.0 °C and 3.40 MPa, liquid and gas phases merge into supercritical nitrogen.",
        solid_gas: "On the sublimation boundary: solid nitrogen and nitrogen gas coexist at equilibrium.",
        solid_liquid: "On the fusion boundary: solid and liquid nitrogen coexist at equilibrium.",
        liquid_gas: "On the vaporization boundary: liquid nitrogen and nitrogen gas coexist at equilibrium."
      },
      ar: {
        triple: "عند −210.0 °C (63.15 K) وضغط 12.53 kPa يتعايش النيتروجين الصلب والسائل والغازي.",
        solid: "النيتروجين الصلب مستقر: جزيئات N₂ في حالة بلورية مبردة جداً دون −210.0 °C.",
        liquid: "النيتروجين السائل مستقر ويُستخدم بكثرة في التبريد فائق البرودة.",
        gas: "النيتروجين الغازي مستقر: تتحرك جزيئات N₂ بحرية في الطور الغازي.",
        supercritical: "فوق −147.0 °C وضغط 3.40 MPa يندمج الطوران في مائع فوق حرج.",
        solid_gas: "على منحنى التسامي: يتعايش النيتروجين الصلب مع غازه.",
        solid_liquid: "على منحنى الانصهار: يتعايش النيتروجين الصلب والسائل.",
        liquid_gas: "على منحنى التبخر: يتعايش النيتروجين السائل مع غازه."
      }
    }
  }
};

// =========================================================
// 3. Elements & State
// =========================================================
const bgCanvas = document.getElementById("bgEffectCanvas");
const bgCtx = bgCanvas.getContext("2d");

const phaseCanvas = document.getElementById("phaseCanvas");
const pCtx = phaseCanvas.getContext("2d");

const particleCanvas = document.getElementById("particleCanvas");
const mCtx = particleCanvas.getContext("2d");

const tempSlider = document.getElementById("temp-slider");
const pressSlider = document.getElementById("press-slider");
const tempValueBtn = document.getElementById("temp-value-btn");
const pressValueBtn = document.getElementById("press-value-btn");
const tempDirectInput = document.getElementById("temp-direct-input");
const pressDirectInput = document.getElementById("press-direct-input");

const stateMenuBtn = document.getElementById("btn-state-menu");
const stateMenuList = document.getElementById("state-menu-list");
const doubleMenuBtn = document.getElementById("btn-double-menu");
const doubleMenuList = document.getElementById("double-menu-list");

let currentLang = "en";
let currentKey = "water";
let cursor = { x: SUBSTANCES.water.tp.x, y: SUBSTANCES.water.tp.y };
let isDragging = false;
let activeState = "triple";

const PAD = { left: 64, right: 26, top: 24, bottom: 48 };

function toCanvasX(nx) {
  return PAD.left + nx * (phaseCanvas.width - PAD.left - PAD.right);
}

function toCanvasY(ny) {
  return phaseCanvas.height - PAD.bottom - ny * (phaseCanvas.height - PAD.top - PAD.bottom);
}

function fromCanvasX(px) {
  const raw = (px - PAD.left) / (phaseCanvas.width - PAD.left - PAD.right);
  return Math.max(0, Math.min(1, raw));
}

function fromCanvasY(py) {
  const raw = (phaseCanvas.height - PAD.bottom - py) / (phaseCanvas.height - PAD.top - PAD.bottom);
  return Math.max(0, Math.min(1, raw));
}

function sublimationY(x, sub) {
  const t = Math.max(0, Math.min(1, x / sub.tp.x));
  return sub.tp.y * Math.pow(t, 1.85);
}

function vaporizationY(x, sub) {
  const t = Math.max(0, Math.min(1, (x - sub.tp.x) / (sub.cp.x - sub.tp.x)));
  return sub.tp.y + (sub.cp.y - sub.tp.y) * Math.pow(t, 1.55);
}

function fusionX(y, sub) {
  const dy = (y - sub.tp.y) / (1 - sub.tp.y);
  const shift = sub.fusionSlopeLeft ? -0.055 * dy : 0.065 * dy;
  return sub.tp.x + shift;
}

function distToPolyline(nx, ny, points) {
  let minD = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const abx = b.x - a.x;
    const aby = b.y - a.y;
    const len2 = abx * abx + aby * aby || 1e-9;
    const t = Math.max(0, Math.min(1, ((nx - a.x) * abx + (ny - a.y) * aby) / len2));
    const px = a.x + t * abx;
    const py = a.y + t * aby;
    minD = Math.min(minD, Math.hypot(nx - px, ny - py));
  }
  return minD;
}

function classifyState(nx, ny, sub) {
  if (Math.hypot(nx - sub.tp.x, ny - sub.tp.y) < 0.032) {
    return "triple";
  }

  const subPts = Array.from({ length: 17 }, (_, i) => {
    const x = (sub.tp.x * i) / 16;
    return { x, y: sublimationY(x, sub) };
  });
  if (distToPolyline(nx, ny, subPts) < 0.022) {
    return "solid_gas";
  }

  if (ny >= sub.tp.y) {
    const fusPts = [
      { x: sub.tp.x, y: sub.tp.y },
      { x: fusionX(1, sub), y: 1 }
    ];
    if (distToPolyline(nx, ny, fusPts) < 0.022) {
      return "solid_liquid";
    }
  }

  if (nx >= sub.tp.x && nx <= sub.cp.x) {
    const vapPts = Array.from({ length: 17 }, (_, i) => {
      const x = sub.tp.x + ((sub.cp.x - sub.tp.x) * i) / 16;
      return { x, y: vaporizationY(x, sub) };
    });
    if (distToPolyline(nx, ny, vapPts) < 0.022) {
      return "liquid_gas";
    }
  }

  if (nx >= sub.cp.x && ny >= sub.cp.y) {
    return "supercritical";
  }
  if (nx <= sub.tp.x) {
    return ny >= sublimationY(nx, sub) ? "solid" : "gas";
  }
  if (nx < fusionX(ny, sub)) {
    return "solid";
  }
  if (nx <= sub.cp.x) {
    return ny >= vaporizationY(nx, sub) ? "liquid" : "gas";
  }
  return ny >= sub.cp.y ? "supercritical" : "gas";
}

function isCoexistingState(state) {
  return state === "triple" || state === "solid_gas" || state === "solid_liquid" || state === "liquid_gas";
}

function formatPressure(pa) {
  if (pa < 1000) return `${pa.toFixed(2)} Pa`;
  if (pa < 1000000) return `${(pa / 1000).toFixed(2)} kPa`;
  return `${(pa / 1000000).toFixed(2)} MPa`;
}

function getTPFromNormalized(nx, ny, sub) {
  if (Math.hypot(nx - sub.tp.x, ny - sub.tp.y) < 0.015) {
    return { tempC: sub.tp.tempC, pressPa: sub.tp.pressPa };
  }
  if (Math.hypot(nx - sub.cp.x, ny - sub.cp.y) < 0.015) {
    return { tempC: sub.cp.tempC, pressPa: sub.cp.pressPa };
  }
  const [tMin, tMax] = sub.tRange;
  const tempC = tMin + nx * (tMax - tMin);
  const [pMin, pMax] = sub.pLogRange;
  const pressPa = Math.pow(10, pMin + ny * (pMax - pMin));
  return { tempC, pressPa };
}

function setNormalizedFromTP(tempC, pressPa, sub) {
  const [tMin, tMax] = sub.tRange;
  const [pMin, pMax] = sub.pLogRange;
  const clampedT = Math.max(tMin, Math.min(tMax, tempC));
  const clampedP = Math.max(Math.pow(10, pMin), Math.min(Math.pow(10, pMax), pressPa));

  cursor.x = (clampedT - tMin) / (tMax - tMin);
  cursor.y = (Math.log10(clampedP) - pMin) / (pMax - pMin);
}

// =========================================================
// 4. Lightweight Background Rain + Stagnant Puddle & Gas Shroud
// =========================================================
function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBgCanvas);
resizeBgCanvas();

// Bolder, clearly visible rain droplets (kept compact for smooth performance)
const rainDrops = Array.from({ length: 26 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  len: 12 + Math.random() * 8,
  speedY: 5.2 + Math.random() * 2.4,
  alpha: 0.42 + Math.random() * 0.22
}));

const gasMotes = Array.from({ length: 22 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: 3 + Math.random() * 3.5,
  speedY: 0.6 + Math.random() * 0.8,
  driftX: (Math.random() - 0.5) * 1.0,
  phase: Math.random() * Math.PI * 2,
  alpha: 0.22 + Math.random() * 0.16
}));

const ripples = [];

function spawnRipple(x, surfaceY) {
  if (ripples.length < 10) {
    ripples.push({ x, y: surfaceY, radius: 3, alpha: 0.52 });
  }
}

function getApplicationsPeakY(viewportHeight) {
  const appsEl = document.getElementById("applications");
  if (!appsEl) return viewportHeight - 130;
  const rect = appsEl.getBoundingClientRect();
  // Peak centered around the middle of the Real-World Applications section
  const midApps = rect.top + rect.height * 0.52;
  return Math.max(viewportHeight - 240, Math.min(viewportHeight - 65, midApps));
}

function drawAmbientBackground(time) {
  const w = bgCanvas.width;
  const h = bgCanvas.height;
  bgCtx.clearRect(0, 0, w, h);

  const mode = SUBSTANCES[currentKey].bgMode;
  const t = time * 0.002;
  const peakY = getApplicationsPeakY(h);

  // More visible gas shroud rising from the bottom with peak around Real-World Applications
  const gasRgb =
    mode === "rain" ? "56, 189, 248" :
    mode === "rising_gas_teal" ? "20, 184, 166" :
    mode === "violet_plume" ? "139, 92, 246" :
    "99, 102, 241";

  const shroudGrad = bgCtx.createLinearGradient(0, peakY, 0, h);
  shroudGrad.addColorStop(0, `rgba(${gasRgb}, 0)`);
  shroudGrad.addColorStop(0.55, `rgba(${gasRgb}, 0.18)`);
  shroudGrad.addColorStop(1, `rgba(${gasRgb}, 0.34)`);
  bgCtx.fillStyle = shroudGrad;
  bgCtx.beginPath();
  bgCtx.moveTo(0, h);
  bgCtx.lineTo(0, peakY + 26);
  bgCtx.quadraticCurveTo(w * 0.5, peakY - 18, w, peakY + 26);
  bgCtx.lineTo(w, h);
  bgCtx.closePath();
  bgCtx.fill();

  if (mode === "rain") {
    // Stagnant water puddle at the bottom with peak in the middle of Real-World Applications
    const puddleGrad = bgCtx.createLinearGradient(0, peakY, 0, h);
    puddleGrad.addColorStop(0, "rgba(2, 132, 199, 0.22)");
    puddleGrad.addColorStop(0.6, "rgba(2, 132, 199, 0.34)");
    puddleGrad.addColorStop(1, "rgba(3, 105, 161, 0.46)");
    bgCtx.fillStyle = puddleGrad;
    bgCtx.beginPath();
    bgCtx.moveTo(0, h);
    bgCtx.lineTo(0, peakY + 34);
    bgCtx.quadraticCurveTo(w * 0.5, peakY - 12, w, peakY + 34);
    bgCtx.lineTo(w, h);
    bgCtx.closePath();
    bgCtx.fill();

    // Subtle puddle surface highlight
    bgCtx.strokeStyle = "rgba(2, 132, 199, 0.48)";
    bgCtx.lineWidth = 2;
    bgCtx.beginPath();
    bgCtx.moveTo(0, peakY + 34);
    bgCtx.quadraticCurveTo(w * 0.5, peakY - 12, w, peakY + 34);
    bgCtx.stroke();

    // Ripples where rain hits the puddle
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.radius += 0.55;
      rp.alpha -= 0.014;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      bgCtx.beginPath();
      bgCtx.ellipse(rp.x, rp.y + 4, rp.radius * 2.0, rp.radius * 0.45, 0, 0, Math.PI * 2);
      bgCtx.strokeStyle = `rgba(3, 105, 161, ${rp.alpha})`;
      bgCtx.lineWidth = 1.6;
      bgCtx.stroke();
    }

    // Bolder, clearly visible rain drops
    bgCtx.lineWidth = 2.2;
    bgCtx.lineCap = "round";
    rainDrops.forEach((d) => {
      d.y += d.speedY;
      // Approximate stagnant puddle surface height at d.x
      const normX = (d.x / w) * 2 - 1;
      const surfaceAtX = (peakY + 11) + normX * normX * 23;

      if (d.y >= surfaceAtX) {
        spawnRipple(d.x, surfaceAtX);
        d.y = -18;
        d.x = Math.random() * w;
      }

      bgCtx.strokeStyle = `rgba(2, 132, 199, ${d.alpha})`;
      bgCtx.beginPath();
      bgCtx.moveTo(d.x, d.y);
      bgCtx.lineTo(d.x, d.y + d.len);
      bgCtx.stroke();
    });
  } else {
    // Rising gas (CO2 / Nitrogen LtR-RtL bottom-to-top; Iodine soft violet wisps)
    gasMotes.forEach((g) => {
      g.y -= g.speedY;
      g.x += g.driftX + Math.sin(t + g.phase) * 0.35;
      if (g.y < -16) {
        g.y = h + 16;
        g.x = Math.random() * w;
      }
      if (g.x < -16) g.x = w + 16;
      if (g.x > w + 16) g.x = -16;

      bgCtx.beginPath();
      bgCtx.arc(g.x, g.y, g.r * 2.0, 0, Math.PI * 2);
      bgCtx.fillStyle = `rgba(${gasRgb}, ${g.alpha})`;
      bgCtx.fill();
    });
  }
}

// =========================================================
// 5. Theme & Language
// =========================================================
function applyTheme(key) {
  const sub = SUBSTANCES[key];
  document.body.classList.remove("theme-water", "theme-co2", "theme-iodine", "theme-nitrogen");
  document.body.classList.add(sub.themeClass);
}

function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  const isAr = lang === "ar";

  document.documentElement.lang = lang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById("temp-label").textContent = dict.tempLabel;
  document.getElementById("press-label").textContent = dict.pressLabel;
  document.getElementById("diagram-title").textContent = `${SUBSTANCES[currentKey].name[lang]} — ${dict.diagramPrefix}`;

  const tbody = document.getElementById("substance-table-body");
  tbody.innerHTML = dict.tableRows
    .map(
      (row) => `
      <tr>
        <td><strong>${row[0]}</strong></td>
        <td dir="ltr">${row[1]}</td>
        <td dir="ltr">${row[2]}</td>
        <td>${row[3]}</td>
      </tr>`
    )
    .join("");

  syncLimitsAndUI();
}

// =========================================================
// 6. Draw Phase Diagram (Region Pop, Triple Point Shine & Flicker, Critical Glow)
// =========================================================
function drawPhaseDiagram(now = 0) {
  const sub = SUBSTANCES[currentKey];
  const labels = I18N[currentLang].canvasLabels;
  const w = phaseCanvas.width;
  const h = phaseCanvas.height;

  // Steady pulse + subtle flicker for triple point coexistence
  const pulse = 0.5 + 0.5 * Math.sin(now * 0.006);
  const flicker = 0.5 + 0.5 * Math.sin(now * 0.023) * Math.cos(now * 0.011);
  const tripleShine = Math.min(1, Math.max(0, 0.55 * pulse + 0.45 * flicker));

  const isTriple = activeState === "triple";
  const glowSolid = isTriple || activeState === "solid" || activeState === "solid_liquid" || activeState === "solid_gas";
  const glowLiquid = isTriple || activeState === "liquid" || activeState === "solid_liquid" || activeState === "liquid_gas";
  const glowGas = isTriple || activeState === "gas" || activeState === "solid_gas" || activeState === "liquid_gas";
  const glowSuper = activeState === "supercritical";

  pCtx.clearRect(0, 0, w, h);

  // Solid Region (Blue)
  pCtx.beginPath();
  pCtx.moveTo(toCanvasX(0), toCanvasY(1));
  pCtx.lineTo(toCanvasX(fusionX(1, sub)), toCanvasY(1));
  pCtx.lineTo(toCanvasX(sub.tp.x), toCanvasY(sub.tp.y));
  for (let i = 20; i >= 0; i--) {
    const x = (sub.tp.x * i) / 20;
    pCtx.lineTo(toCanvasX(x), toCanvasY(sublimationY(x, sub)));
  }
  pCtx.closePath();
  pCtx.fillStyle = glowSolid
    ? `rgba(37, 99, 235, ${isTriple ? 0.22 + 0.12 * tripleShine : 0.25 + 0.05 * pulse})`
    : "rgba(37, 99, 235, 0.12)";
  pCtx.fill();

  // Liquid Region (Green/Teal)
  pCtx.beginPath();
  pCtx.moveTo(toCanvasX(fusionX(1, sub)), toCanvasY(1));
  pCtx.lineTo(toCanvasX(sub.cp.x), toCanvasY(1));
  pCtx.lineTo(toCanvasX(sub.cp.x), toCanvasY(sub.cp.y));
  for (let i = 20; i >= 0; i--) {
    const x = sub.tp.x + ((sub.cp.x - sub.tp.x) * i) / 20;
    pCtx.lineTo(toCanvasX(x), toCanvasY(vaporizationY(x, sub)));
  }
  pCtx.lineTo(toCanvasX(sub.tp.x), toCanvasY(sub.tp.y));
  pCtx.closePath();
  pCtx.fillStyle = glowLiquid
    ? `rgba(16, 185, 129, ${isTriple ? 0.23 + 0.12 * tripleShine : 0.26 + 0.05 * pulse})`
    : "rgba(16, 185, 129, 0.13)";
  pCtx.fill();

  // Supercritical Region (Purple — not active at triple point)
  pCtx.fillStyle = glowSuper
    ? `rgba(124, 58, 237, ${0.24 + 0.05 * pulse})`
    : "rgba(124, 58, 237, 0.11)";
  pCtx.fillRect(
    toCanvasX(sub.cp.x),
    toCanvasY(1),
    toCanvasX(1) - toCanvasX(sub.cp.x),
    toCanvasY(sub.cp.y) - toCanvasY(1)
  );

  // Gas Region (Yellow/Orange)
  pCtx.beginPath();
  for (let i = 0; i <= 20; i++) {
    const x = (sub.tp.x * i) / 20;
    pCtx[i === 0 ? "moveTo" : "lineTo"](toCanvasX(x), toCanvasY(sublimationY(x, sub)));
  }
  for (let i = 1; i <= 20; i++) {
    const x = sub.tp.x + ((sub.cp.x - sub.tp.x) * i) / 20;
    pCtx.lineTo(toCanvasX(x), toCanvasY(vaporizationY(x, sub)));
  }
  pCtx.lineTo(toCanvasX(1), toCanvasY(sub.cp.y));
  pCtx.lineTo(toCanvasX(1), toCanvasY(0));
  pCtx.lineTo(toCanvasX(0), toCanvasY(0));
  pCtx.closePath();
  pCtx.fillStyle = glowGas
    ? `rgba(245, 158, 11, ${isTriple ? 0.22 + 0.12 * tripleShine : 0.25 + 0.05 * pulse})`
    : "rgba(245, 158, 11, 0.12)";
  pCtx.fill();

  // Dashed supercritical lines
  pCtx.save();
  pCtx.setLineDash([5, 5]);
  pCtx.strokeStyle = "#7c3aed";
  pCtx.lineWidth = 1.5;
  pCtx.beginPath();
  pCtx.moveTo(toCanvasX(sub.cp.x), toCanvasY(sub.cp.y));
  pCtx.lineTo(toCanvasX(sub.cp.x), toCanvasY(1));
  pCtx.moveTo(toCanvasX(sub.cp.x), toCanvasY(sub.cp.y));
  pCtx.lineTo(toCanvasX(1), toCanvasY(sub.cp.y));
  pCtx.stroke();
  pCtx.restore();

  // Phase Boundary Curves
  function traceSublimation() {
    pCtx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = (sub.tp.x * i) / 24;
      pCtx[i === 0 ? "moveTo" : "lineTo"](toCanvasX(x), toCanvasY(sublimationY(x, sub)));
    }
  }

  function traceFusion() {
    pCtx.beginPath();
    pCtx.moveTo(toCanvasX(sub.tp.x), toCanvasY(sub.tp.y));
    pCtx.lineTo(toCanvasX(fusionX(1, sub)), toCanvasY(1));
  }

  function traceVaporization() {
    pCtx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const x = sub.tp.x + ((sub.cp.x - sub.tp.x) * i) / 24;
      pCtx[i === 0 ? "moveTo" : "lineTo"](toCanvasX(x), toCanvasY(vaporizationY(x, sub)));
    }
  }

  // Active boundary shimmer on 2-state coexistence
  if (activeState === "solid_gas" || activeState === "solid_liquid" || activeState === "liquid_gas") {
    pCtx.save();
    pCtx.strokeStyle = `rgba(2, 132, 199, ${0.35 + 0.4 * pulse})`;
    pCtx.lineWidth = 8 + pulse * 3;
    if (activeState === "solid_gas") traceSublimation();
    if (activeState === "solid_liquid") traceFusion();
    if (activeState === "liquid_gas") traceVaporization();
    pCtx.stroke();
    pCtx.restore();
  }

  pCtx.lineWidth = 3;
  pCtx.strokeStyle = "#0f172a";
  traceSublimation();
  pCtx.stroke();
  traceFusion();
  pCtx.stroke();
  traceVaporization();
  pCtx.stroke();

  // Region Labels (shine & flicker together when at Triple Point)
  pCtx.font = "700 14px -apple-system, BlinkMacSystemFont, 'Noto Sans Arabic', sans-serif";
  pCtx.textAlign = "center";

  pCtx.save();
  if (isTriple) {
    pCtx.shadowColor = `rgba(37, 99, 235, ${0.45 + 0.45 * tripleShine})`;
    pCtx.shadowBlur = 6 + 9 * tripleShine;
  }
  pCtx.fillStyle = glowSolid ? "#1e3a8a" : "#1d4ed8";
  pCtx.fillText(labels.solid, toCanvasX(0.18), toCanvasY(0.66));
  pCtx.restore();

  pCtx.save();
  if (isTriple) {
    pCtx.shadowColor = `rgba(16, 185, 129, ${0.45 + 0.45 * tripleShine})`;
    pCtx.shadowBlur = 6 + 9 * tripleShine;
  }
  pCtx.fillStyle = glowLiquid ? "#065f46" : "#047857";
  pCtx.fillText(labels.liquid, toCanvasX(0.57), toCanvasY(0.72));
  pCtx.restore();

  pCtx.save();
  if (isTriple) {
    pCtx.shadowColor = `rgba(245, 158, 11, ${0.45 + 0.45 * tripleShine})`;
    pCtx.shadowBlur = 6 + 9 * tripleShine;
  }
  pCtx.fillStyle = glowGas ? "#92400e" : "#b45309";
  pCtx.fillText(labels.gas, toCanvasX(0.64), toCanvasY(0.22));
  pCtx.restore();

  pCtx.font = "700 12px -apple-system, BlinkMacSystemFont, 'Noto Sans Arabic', sans-serif";
  pCtx.fillStyle = glowSuper ? "#4c1d95" : "#6d28d9";
  pCtx.fillText(labels.supercritical, toCanvasX(0.90), toCanvasY(0.93));

  // Triple Point Marker + Glow
  const tpX = toCanvasX(sub.tp.x);
  const tpY = toCanvasY(sub.tp.y);

  if (isTriple) {
    pCtx.beginPath();
    pCtx.arc(tpX, tpY, 12 + 7 * tripleShine, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(15, 118, 110, ${0.22 + 0.28 * tripleShine})`;
    pCtx.fill();
  }

  pCtx.beginPath();
  pCtx.arc(tpX, tpY, 7, 0, Math.PI * 2);
  pCtx.fillStyle = "#0f766e";
  pCtx.fill();
  pCtx.lineWidth = 2.5;
  pCtx.strokeStyle = "#ffffff";
  pCtx.stroke();

  pCtx.fillStyle = "#0f172a";
  pCtx.font = "700 12px -apple-system, BlinkMacSystemFont, 'Noto Sans Arabic', sans-serif";
  pCtx.textAlign = "left";
  pCtx.fillText(labels.triplePoint, tpX + 11, tpY + 4);

  // Critical Point Marker + Purple Glow ONLY when on the critical point or supercritical
  const cpX = toCanvasX(sub.cp.x);
  const cpY = toCanvasY(sub.cp.y);
  const onCriticalPoint = Math.hypot(cursor.x - sub.cp.x, cursor.y - sub.cp.y) < 0.032;

  if (onCriticalPoint || activeState === "supercritical") {
    pCtx.beginPath();
    pCtx.arc(cpX, cpY, 12 + pulse * 6, 0, Math.PI * 2);
    pCtx.fillStyle = `rgba(124, 58, 237, ${0.24 + 0.24 * pulse})`;
    pCtx.fill();
  }

  pCtx.beginPath();
  pCtx.arc(cpX, cpY, 6.5, 0, Math.PI * 2);
  pCtx.fillStyle = "#7c3aed";
  pCtx.fill();
  pCtx.lineWidth = 2.5;
  pCtx.strokeStyle = "#ffffff";
  pCtx.stroke();

  pCtx.fillStyle = "#0f172a";
  pCtx.fillText(labels.criticalPoint, cpX - 42, cpY - 12);

  // Axes
  pCtx.strokeStyle = "#475569";
  pCtx.lineWidth = 1.5;
  pCtx.beginPath();
  pCtx.moveTo(PAD.left, PAD.top);
  pCtx.lineTo(PAD.left, h - PAD.bottom);
  pCtx.lineTo(w - PAD.right, h - PAD.bottom);
  pCtx.stroke();

  // Axis Titles
  pCtx.fillStyle = "#0f172a";
  pCtx.font = "700 13px -apple-system, BlinkMacSystemFont, 'Noto Sans Arabic', sans-serif";
  pCtx.textAlign = "center";
  pCtx.fillText(labels.xAxis, PAD.left + (w - PAD.left - PAD.right) / 2, h - 14);

  pCtx.save();
  pCtx.translate(18, PAD.top + (h - PAD.top - PAD.bottom) / 2);
  pCtx.rotate(-Math.PI / 2);
  pCtx.fillText(labels.yAxis, 0, 0);
  pCtx.restore();

  // Cursor Crosshair
  const cx = toCanvasX(cursor.x);
  const cy = toCanvasY(cursor.y);

  pCtx.save();
  pCtx.setLineDash([4, 4]);
  pCtx.strokeStyle = "#ef4444";
  pCtx.lineWidth = 1.25;
  pCtx.beginPath();
  pCtx.moveTo(cx, PAD.top);
  pCtx.lineTo(cx, h - PAD.bottom);
  pCtx.moveTo(PAD.left, cy);
  pCtx.lineTo(w - PAD.right, cy);
  pCtx.stroke();
  pCtx.restore();

  if (isCoexistingState(activeState)) {
    pCtx.beginPath();
    pCtx.arc(cx, cy, 11 + pulse * 4, 0, Math.PI * 2);
    pCtx.strokeStyle = `rgba(239, 68, 68, ${0.4 + 0.4 * pulse})`;
    pCtx.lineWidth = 2;
    pCtx.stroke();
  }

  pCtx.beginPath();
  pCtx.arc(cx, cy, 6.5, 0, Math.PI * 2);
  pCtx.fillStyle = "#ef4444";
  pCtx.fill();
  pCtx.lineWidth = 2;
  pCtx.strokeStyle = "#ffffff";
  pCtx.stroke();
}

// =========================================================
// 7. Sync Limits, Sliders & Readout
// =========================================================
function syncLimitsAndUI() {
  const sub = SUBSTANCES[currentKey];
  const dict = I18N[currentLang];
  const [tMin, tMax] = sub.tRange;
  const [pMinLog, pMaxLog] = sub.pLogRange;
  const pMin = Math.pow(10, pMinLog);
  const pMax = Math.pow(10, pMaxLog);

  document.getElementById("triple-card-desc").textContent = sub.cardSummary[currentLang].triple;
  document.getElementById("critical-card-desc").textContent = sub.cardSummary[currentLang].critical;

  document.getElementById("temp-min-label").textContent = `${tMin.toFixed(1)} °C`;
  document.getElementById("temp-max-label").textContent = `${tMax.toFixed(1)} °C`;
  document.getElementById("press-min-label").textContent = formatPressure(pMin);
  document.getElementById("press-max-label").textContent = formatPressure(pMax);

  activeState = classifyState(cursor.x, cursor.y, sub);
  const { tempC, pressPa } = getTPFromNormalized(cursor.x, cursor.y, sub);
  const tempK = tempC + 273.15;
  const pressAtm = pressPa / 101325;

  tempSlider.value = Math.round(cursor.x * 1000);
  pressSlider.value = Math.round(cursor.y * 1000);

  tempValueBtn.textContent = `${tempC.toFixed(2)} °C`;
  pressValueBtn.textContent = formatPressure(pressPa);

  if (tempDirectInput.classList.contains("hidden")) {
    tempDirectInput.value = tempC.toFixed(2);
  }
  if (pressDirectInput.classList.contains("hidden")) {
    pressDirectInput.value = Math.round(pressPa);
  }

  document.getElementById("temp-k").textContent = `${tempK.toFixed(2)} K`;
  document.getElementById("press-atm").textContent = `${pressAtm < 0.01 ? pressAtm.toExponential(2) : pressAtm.toFixed(3)} atm`;
  document.getElementById("state-description").textContent = sub.notes[currentLang][activeState];

  const badge = document.getElementById("phase-badge");
  const caption = document.getElementById("particle-caption");

  const styles = {
    triple: ["#ccfbf1", "#115e59"],
    solid: ["#dbeafe", "#1e40af"],
    liquid: ["#d1fae5", "#065f46"],
    gas: ["#fef3c7", "#92400e"],
    supercritical: ["#ede9fe", "#5b21b6"],
    solid_gas: ["#e0f2fe", "#075985"],
    solid_liquid: ["#dbeafe", "#1e40af"],
    liquid_gas: ["#fef9c3", "#854d0e"]
  };

  const [text, cap] = dict.phases[activeState];
  const [bg, fg] = styles[activeState];
  badge.textContent = text;
  badge.style.backgroundColor = bg;
  badge.style.color = fg;
  badge.classList.toggle("coexisting-glow", isCoexistingState(activeState));
  caption.textContent = cap;
}

tempValueBtn.addEventListener("click", () => {
  const sub = SUBSTANCES[currentKey];
  const { tempC } = getTPFromNormalized(cursor.x, cursor.y, sub);
  tempDirectInput.min = sub.tRange[0];
  tempDirectInput.max = sub.tRange[1];
  tempDirectInput.value = tempC.toFixed(2);
  tempValueBtn.classList.add("hidden");
  tempDirectInput.classList.remove("hidden");
  tempDirectInput.focus();
  tempDirectInput.select();
});

function commitTempInput() {
  const sub = SUBSTANCES[currentKey];
  const val = parseFloat(tempDirectInput.value);
  if (!Number.isNaN(val)) {
    const { pressPa } = getTPFromNormalized(cursor.x, cursor.y, sub);
    setNormalizedFromTP(val, pressPa, sub);
  }
  tempDirectInput.classList.add("hidden");
  tempValueBtn.classList.remove("hidden");
  syncLimitsAndUI();
}

tempDirectInput.addEventListener("blur", commitTempInput);
tempDirectInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") commitTempInput();
  if (e.key === "Escape") {
    tempDirectInput.classList.add("hidden");
    tempValueBtn.classList.remove("hidden");
  }
});

pressValueBtn.addEventListener("click", () => {
  const sub = SUBSTANCES[currentKey];
  const [pMinLog, pMaxLog] = sub.pLogRange;
  const { pressPa } = getTPFromNormalized(cursor.x, cursor.y, sub);
  pressDirectInput.min = Math.pow(10, pMinLog);
  pressDirectInput.max = Math.pow(10, pMaxLog);
  pressDirectInput.value = Math.round(pressPa);
  pressValueBtn.classList.add("hidden");
  pressDirectInput.classList.remove("hidden");
  pressDirectInput.focus();
  pressDirectInput.select();
});

function commitPressInput() {
  const sub = SUBSTANCES[currentKey];
  const val = parseFloat(pressDirectInput.value);
  if (!Number.isNaN(val) && val > 0) {
    const { tempC } = getTPFromNormalized(cursor.x, cursor.y, sub);
    setNormalizedFromTP(tempC, val, sub);
  }
  pressDirectInput.classList.add("hidden");
  pressValueBtn.classList.remove("hidden");
  syncLimitsAndUI();
}

pressDirectInput.addEventListener("blur", commitPressInput);
pressDirectInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") commitPressInput();
  if (e.key === "Escape") {
    pressDirectInput.classList.add("hidden");
    pressValueBtn.classList.remove("hidden");
  }
});

tempSlider.addEventListener("input", () => {
  cursor.x = Number(tempSlider.value) / 1000;
  syncLimitsAndUI();
});

pressSlider.addEventListener("input", () => {
  cursor.y = Number(pressSlider.value) / 1000;
  syncLimitsAndUI();
});

// =========================================================
// 8. Molecular Particle Simulation (1, 2, or 3 Coexisting States)
// =========================================================
const particles = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  x: Math.random() * 340,
  y: Math.random() * 175,
  vx: (Math.random() - 0.5) * 2.5,
  vy: (Math.random() - 0.5) * 2.5,
  phaseOffset: Math.random() * Math.PI * 2
}));

function drawSolidParticle(p, idx, t, cols, startX, startY, gapX, gapY) {
  const col = idx % cols;
  const row = Math.floor(idx / cols);
  const x = startX + col * gapX + Math.sin(t * 4 + p.phaseOffset) * 1.6;
  const y = startY + row * gapY + Math.cos(t * 4 + p.phaseOffset) * 1.6;
  mCtx.beginPath();
  mCtx.arc(x, y, 4.8, 0, Math.PI * 2);
  mCtx.fillStyle = "#60a5fa";
  mCtx.fill();
}

function drawLiquidParticle(p, minX, maxX, minY, maxY) {
  p.x += p.vx * 0.65;
  p.y += p.vy * 0.65;
  if (p.x < minX) { p.x = minX; p.vx = Math.abs(p.vx); }
  if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx); }
  if (p.y < minY) { p.y = minY; p.vy = Math.abs(p.vy); }
  if (p.y > maxY) { p.y = maxY; p.vy = -Math.abs(p.vy); }
  mCtx.beginPath();
  mCtx.arc(p.x, p.y, 4.8, 0, Math.PI * 2);
  mCtx.fillStyle = "#34d399";
  mCtx.fill();
}

function drawGasParticle(p, minX, maxX, minY, maxY, speedMult = 2.1, color = "#fbbf24") {
  p.x += p.vx * speedMult;
  p.y += p.vy * speedMult;
  if (p.x < minX) { p.x = minX; p.vx = Math.abs(p.vx); }
  if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx); }
  if (p.y < minY) { p.y = minY; p.vy = Math.abs(p.vy); }
  if (p.y > maxY) { p.y = maxY; p.vy = -Math.abs(p.vy); }
  mCtx.beginPath();
  mCtx.arc(p.x, p.y, 4.8, 0, Math.PI * 2);
  mCtx.fillStyle = color;
  mCtx.fill();
}

function animateAll(time) {
  drawAmbientBackground(time);
  drawPhaseDiagram(time);

  const w = particleCanvas.width;
  const h = particleCanvas.height;
  mCtx.clearRect(0, 0, w, h);

  const t = time * 0.004;

  if (activeState === "solid") {
    particles.forEach((p, idx) => drawSolidParticle(p, idx, t, 9, 46, 26, 30, 24));
  } else if (activeState === "liquid") {
    particles.forEach((p) => drawLiquidParticle(p, 14, w - 14, 78, h - 12));
  } else if (activeState === "gas") {
    particles.forEach((p) => drawGasParticle(p, 10, w - 10, 10, h - 10, 2.2, "#fbbf24"));
  } else if (activeState === "supercritical") {
    particles.forEach((p) => drawGasParticle(p, 12, w - 12, 12, h - 12, 1.5, "#c084fc"));
  } else if (activeState === "solid_gas") {
    particles.forEach((p, idx) => {
      if (idx < 21) {
        drawSolidParticle(p, idx, t, 7, 82, 114, 28, 19);
      } else {
        drawGasParticle(p, 10, w - 10, 10, 82, 2.1, "#fbbf24");
      }
    });
  } else if (activeState === "solid_liquid") {
    particles.forEach((p, idx) => {
      if (idx < 20) {
        drawSolidParticle(p, idx, t, 4, 24, 34, 24, 26);
      } else {
        drawLiquidParticle(p, 135, w - 14, 72, h - 12);
      }
    });
  } else if (activeState === "liquid_gas") {
    particles.forEach((p, idx) => {
      if (idx < 24) {
        drawLiquidParticle(p, 14, w - 14, 102, h - 12);
      } else {
        drawGasParticle(p, 10, w - 10, 10, 82, 2.1, "#fbbf24");
      }
    });
  } else {
    particles.forEach((p, idx) => {
      if (idx < 15) {
        drawSolidParticle(p, idx, t, 5, 20, 106, 20, 20);
      } else if (idx < 30) {
        drawLiquidParticle(p, 138, w - 14, 102, h - 12);
      } else {
        drawGasParticle(p, 10, w - 10, 10, 76, 1.9, "#fbbf24");
      }
    });
  }

  requestAnimationFrame(animateAll);
}

// =========================================================
// 9. Pointer/Touch, Dropdowns & Substance Controls
// =========================================================
function updateCursorFromEvent(e) {
  const rect = phaseCanvas.getBoundingClientRect();
  const scaleX = phaseCanvas.width / rect.width;
  const scaleY = phaseCanvas.height / rect.height;
  const touch = e.touches && e.touches[0];
  const clientX = touch ? touch.clientX : e.clientX;
  const clientY = touch ? touch.clientY : e.clientY;

  cursor.x = fromCanvasX((clientX - rect.left) * scaleX);
  cursor.y = fromCanvasY((clientY - rect.top) * scaleY);
  syncLimitsAndUI();
}

phaseCanvas.addEventListener("mousedown", (e) => {
  isDragging = true;
  updateCursorFromEvent(e);
});

window.addEventListener("mousemove", (e) => {
  if (isDragging) updateCursorFromEvent(e);
});

window.addEventListener("mouseup", () => {
  isDragging = false;
});

phaseCanvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  isDragging = true;
  updateCursorFromEvent(e);
}, { passive: false });

phaseCanvas.addEventListener("touchmove", (e) => {
  e.preventDefault();
  updateCursorFromEvent(e);
}, { passive: false });

window.addEventListener("touchend", () => {
  isDragging = false;
});

function closeAllMenus() {
  stateMenuList.classList.add("hidden");
  stateMenuBtn.setAttribute("aria-expanded", "false");
  doubleMenuList.classList.add("hidden");
  doubleMenuBtn.setAttribute("aria-expanded", "false");
}

stateMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const wasHidden = stateMenuList.classList.contains("hidden");
  closeAllMenus();
  if (wasHidden) {
    stateMenuList.classList.remove("hidden");
    stateMenuBtn.setAttribute("aria-expanded", "true");
  }
});

doubleMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const wasHidden = doubleMenuList.classList.contains("hidden");
  closeAllMenus();
  if (wasHidden) {
    doubleMenuList.classList.remove("hidden");
    doubleMenuBtn.setAttribute("aria-expanded", "true");
  }
});

document.querySelectorAll("[data-target-state]").forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.targetState;
    const sub = SUBSTANCES[currentKey];
    if (sub.presets[target]) {
      cursor = { ...sub.presets[target] };
      syncLimitsAndUI();
    }
    closeAllMenus();
  });
});

document.querySelectorAll("[data-target-double]").forEach((item) => {
  item.addEventListener("click", () => {
    const pair = item.dataset.targetDouble;
    const sub = SUBSTANCES[currentKey];

    if (pair === "solid_gas") {
      const midX = sub.tp.x * 0.55;
      cursor = { x: midX, y: sublimationY(midX, sub) };
    } else if (pair === "solid_liquid") {
      const midY = sub.tp.y + (1 - sub.tp.y) * 0.52;
      cursor = { x: fusionX(midY, sub), y: midY };
    } else if (pair === "liquid_gas") {
      const midX = sub.tp.x + (sub.cp.x - sub.tp.x) * 0.5;
      cursor = { x: midX, y: vaporizationY(midX, sub) };
    }

    syncLimitsAndUI();
    closeAllMenus();
  });
});

window.addEventListener("click", closeAllMenus);

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentKey = btn.dataset.substance;

    applyTheme(currentKey);
    const sub = SUBSTANCES[currentKey];
    document.getElementById("diagram-title").textContent = `${sub.name[currentLang]} — ${I18N[currentLang].diagramPrefix}`;
    cursor = { x: sub.tp.x, y: sub.tp.y };
    syncLimitsAndUI();
  });
});

document.getElementById("btn-triple").addEventListener("click", () => {
  const sub = SUBSTANCES[currentKey];
  cursor = { x: sub.tp.x, y: sub.tp.y };
  syncLimitsAndUI();
});

document.getElementById("btn-critical").addEventListener("click", () => {
  const sub = SUBSTANCES[currentKey];
  cursor = { x: sub.cp.x, y: sub.cp.y };
  syncLimitsAndUI();
});

// =========================================================
// 10. Initialize
// =========================================================
applyTheme(currentKey);
applyLanguage("en");
requestAnimationFrame(animateAll);
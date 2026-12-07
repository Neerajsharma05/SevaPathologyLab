export const serviceCategories = [
  {
    name: "Blood & Hematology Tests",
    tagline: "Complete blood cell counts, anemia screening & coagulation studies",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    items: [
      {
        name: "Complete Blood Count (CBC / Hemogram)",
        description: "Evaluates RBC, WBC, Hemoglobin, Platelets, MCV, and MCH levels.",
        sample: "Blood (EDTA)",
        fasting: "Not required",
      },
      {
        name: "Hemoglobin (Hb) & PCV",
        description: "Screens for anemia, blood loss, and overall oxygen-carrying capacity.",
        sample: "Blood",
        fasting: "Not required",
      },
      {
        name: "ESR (Erythrocyte Sedimentation Rate)",
        description: "Detects underlying inflammation, infection, or autoimmune activity.",
        sample: "Blood",
        fasting: "Not required",
      },
      {
        name: "Blood Group & Rh Typing",
        description: "Determines ABO blood group and Rh factor status.",
        sample: "Blood",
        fasting: "Not required",
      },
      {
        name: "Platelet Count & Peripheral Smear",
        description: "Assesses platelet levels and blood cell morphology for fever workups.",
        sample: "Blood",
        fasting: "Not required",
      },
      {
        name: "Coagulation Profile (PT / INR / aPTT)",
        description: "Measures blood clotting time prior to surgery or anticoagulant monitoring.",
        sample: "Blood (Citrate)",
        fasting: "Not required",
      },
    ],
  },
  {
    name: "Urine & Clinical Pathology",
    tagline: "Routine urinalysis, microscopy, kidney infection & stool diagnostics",
    image:
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80",
    items: [
      {
        name: "Urine Routine & Microscopy (Urine R/M)",
        description: "Physical, chemical, and microscopic examination for UTI, sugar, and protein.",
        sample: "Midstream Urine",
        fasting: "Not required",
      },
      {
        name: "Urine Culture & Sensitivity",
        description: "Identifies urinary tract infection bacteria and effective antibiotics.",
        sample: "Sterile Urine",
        fasting: "Not required",
      },
      {
        name: "Urine Microalbumin & ACR",
        description: "Early detection of diabetic kidney changes and protein leakage.",
        sample: "Spot Urine",
        fasting: "Not required",
      },
      {
        name: "Urine Pregnancy Test (UPT)",
        description: "Rapid qualitative hCG detection in early morning urine sample.",
        sample: "First Morning Urine",
        fasting: "Not required",
      },
      {
        name: "Stool Routine & Occult Blood",
        description: "Checks for digestive infections, parasites, and hidden gastrointestinal bleeding.",
        sample: "Stool",
        fasting: "Not required",
      },
      {
        name: "Semen Analysis",
        description: "Evaluates sperm count, motility, and morphology per clinical standards.",
        sample: "Semen",
        fasting: "3–5 days abstinence",
      },
    ],
  },
  {
    name: "Diabetes & Biochemistry",
    tagline: "Blood glucose monitoring, liver, kidney & heart lipid profiles",
    image:
      "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80",
    items: [
      {
        name: "Blood Sugar (Fasting / PP / Random)",
        description: "Measures immediate blood glucose levels for diabetes screening and control.",
        sample: "Blood (Fluoride)",
        fasting: "8–10 hrs for Fasting",
      },
      {
        name: "HbA1c (Glycosylated Hemoglobin)",
        description: "Reflects average blood sugar control over the past 2 to 3 months.",
        sample: "Blood (EDTA)",
        fasting: "Not required",
      },
      {
        name: "Liver Function Test (LFT)",
        description: "Includes Bilirubin, SGOT, SGPT, Alkaline Phosphatase, and Total Protein.",
        sample: "Blood (Serum)",
        fasting: "8–10 hrs preferred",
      },
      {
        name: "Kidney Function Test (KFT / RFT)",
        description: "Measures Urea, Creatinine, Uric Acid, BUN, and Electrolytes (Na, K, Cl).",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Lipid Profile (Cholesterol Panel)",
        description: "Evaluates Total Cholesterol, HDL, LDL, VLDL, and Triglycerides.",
        sample: "Blood (Serum)",
        fasting: "10–12 hrs fasting",
      },
      {
        name: "Serum Calcium, Phosphorus & Uric Acid",
        description: "Assesses bone metabolism, joint pain, and gout risk factors.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
    ],
  },
  {
    name: "Thyroid, Hormones & Vitamins",
    tagline: "Endocrine balance, fertility panels & essential nutritional markers",
    image:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
    items: [
      {
        name: "Thyroid Profile (T3, T4, TSH)",
        description: "Complete screening for hypothyroidism, hyperthyroidism, and thyroid function.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Free Thyroid Panel (FT3, FT4, TSH)",
        description: "Measures unbound active thyroid hormones for precise clinical dosing.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Vitamin D (25-Hydroxy) & Vitamin B12",
        description: "Checks bone health, fatigue, nerve function, and nutritional deficiencies.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Iron Studies & Ferritin",
        description: "Evaluates stored iron, TIBC, and transferrin saturation in anemia.",
        sample: "Blood (Serum)",
        fasting: "Morning sample preferred",
      },
      {
        name: "Reproductive Hormones (LH, FSH, Prolactin)",
        description: "Hormonal assessment for menstrual irregularities, PCOS, and fertility.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Beta-hCG (Quantitative)",
        description: "Measures exact pregnancy hormone levels for confirmation and monitoring.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
    ],
  },
  {
    name: "Fever, Serology & Infectious Panels",
    tagline: "Rapid antigen/antibody diagnostics for seasonal fevers & infections",
    image:
      "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80",
    items: [
      {
        name: "Dengue Profile (NS1 Antigen, IgG & IgM)",
        description: "Early and late-phase detection of dengue virus infection.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Typhoid (Widal Test & TyphiDot IgM)",
        description: "Detects enteric fever antibodies for persistent high fever cases.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Malaria Parasite (Antigen Card & Slide)",
        description: "Rapid detection of Plasmodium falciparum and vivax species.",
        sample: "Blood (EDTA)",
        fasting: "Not required",
      },
      {
        name: "CRP (C-Reactive Protein) & RA Factor",
        description: "Acute inflammation marker and rheumatoid arthritis screening.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Viral Markers (HBsAg, Anti-HCV, HIV I & II)",
        description: "Pre-operative and routine screening for Hepatitis B, Hepatitis C, and HIV.",
        sample: "Blood (Serum)",
        fasting: "Not required",
      },
      {
        name: "Complete Fever Panel",
        description: "Combined CBC, Malaria, Typhoid, Dengue NS1, and Urine Routine check.",
        sample: "Blood & Urine",
        fasting: "Not required",
      },
    ],
  },
];
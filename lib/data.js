// Centralized verified clinical and doctor dataset for Dr. Satyajit Acharya

export const doctorInfo = {
  name: "Dr. Satyajit Acharya",
  designation: "Pulmonary, Critical Care & Sleep Medicine Specialist",
  tagline: "Dedicated to compassionate pulmonary care, advanced bronchoscopic diagnostics, and restorative sleep medicine.",
  headline: "Expert Respiratory Care. A Better Breath for Life.",
  supportingText: "Dedicated to pulmonary, respiratory and sleep medicine, with a focus on accurate diagnosis, advanced procedures and compassionate patient care in Bhubaneswar, Odisha.",
  qualifications: [
    { title: "MBBS", description: "Bachelor of Medicine & Bachelor of Surgery" },
    { title: "DNB (Respiratory Diseases)", description: "Diplomate of National Board in Respiratory Diseases" },
    { title: "PDF (Pulmonology), CMC Vellore", description: "Post-Doctoral Fellowship in Pulmonology, Christian Medical College, Vellore" }
  ],
  specializations: [
    "Pulmonary Medicine",
    "Respiratory Medicine",
    "Sleep-Disordered Breathing & Sleep Medicine",
    "Interventional Pulmonology & Diagnostic Bronchoscopy",
    "Chronic Lung Diseases (Asthma, COPD, ILD)",
    "Pleural Interventions & Thoracic Ultrasound"
  ],
  images: {
    logo: "/images/logo/logo.png",
    hero: "/images/doctor/dr-satyajit-acharya-portrait.jpg",
    clinical: "/images/doctor/dr-satyajit-acharya-clinical.jpg",
    presentation: "/images/doctor/dr-satyajit-acharya-presentation.jpg",
    alt: "Dr. Satyajit Acharya - Pulmonologist and Sleep Medicine Specialist Bhubaneswar"
  },
  associations: [
    {
      id: "sum-ultimate-medicare",
      name: "SUM Ultimate Medicare",
      role: "Consultant Pulmonologist & Respiratory Specialist",
      type: "Primary Hospital Association",
      address: "K-8, Kalinga Nagar, Ghatikia, Bhubaneswar, Odisha – 751003",
      phone: "+91 0674 3 500 500",
      ambulance: "+91 0674 266 1111",
      email: "sumum_bbsr@soahospitals.com",
      profileUrl: "https://sumum.soahospitals.com/doctors/dr-satyajit-acharya",
      timings: "Monday – Saturday: 10:00 AM – 4:00 PM (OPD)",
      isPrimary: true,
      status: "Verified Official Hospital Association"
    },
    {
      id: "respitronics-clinic",
      name: "Respitronics | Advanced Chest Clinic",
      role: "Consultant Chest Physician",
      type: "Independent Outpatient Clinic Listing",
      address: "HIG 95, Lane 4, Dharma Vihar, near Dharma Vihar Park, SOA Campus, Khandagiri, Bhubaneswar, Odisha – 751030",
      phone: "+91 93218 62521",
      timings: "Evening Consultations (By Prior Appointment)",
      isPrimary: false,
      status: "Research Listing – Subject to Doctor Confirmation"
    }
  ]
};

export const awardsData = [
  {
    year: "2019",
    title: "Dr. Hans Kumar Gold Medal",
    category: "Best Research Award",
    institution: "RASPULMOCON",
    description: "Conferred the prestigious Dr. Hans Kumar Gold Medal for outstanding scientific research contribution in the field of pulmonary medicine."
  },
  {
    year: "2019",
    title: "First Place – Postgraduate Oral Paper Presentation",
    category: "Academic Presentation",
    institution: "RASPULMOCON",
    description: "Secured first prize in competitive oral presentation highlighting clinical outcomes in complex respiratory cases."
  },
  {
    year: "2018",
    title: "Best Orator Award",
    category: "Clinical Excellence & Oratory",
    institution: "Torrent Young Scholar Award",
    description: "Honored with the Best Orator distinction in the prestigious national Young Scholar Award conference for pulmonary trainees."
  },
  {
    year: "2017",
    title: "Third Place – National Respiratory Disease Quiz",
    category: "National Competition",
    institution: "NAPCON",
    description: "Ranked among top performers nationally in the clinical quiz conducted at the Annual National Conference on Pulmonary Diseases."
  },
  {
    year: "2017",
    title: "First Place – State-Level NCCP Oral Paper Presentation",
    category: "Research Presentation",
    institution: "National College of Chest Physicians (NCCP) / RASPULMOCON",
    description: "Awarded top honors for research presentation evaluated by leading national chest physicians."
  }
];

export const specialitiesData = [
  {
    slug: "pulmonology",
    title: "Pulmonary Medicine",
    shortDesc: "Comprehensive medical evaluation and management of acute and chronic lung conditions with evidence-based protocols.",
    icon: "Activity",
    highlights: ["Detailed Pulmonary Function Testing", "In-depth clinical diagnosis", "Personalized chronic care plans", "Multidisciplinary management"],
    fullDesc: "Pulmonary Medicine encompasses the prevention, diagnosis, and treatment of respiratory tract illnesses affecting the lungs, airways, alveoli, and pleura. Dr. Satyajit Acharya employs patient-centric, evidence-supported medical therapies for persistent cough, dyspnea, and complex thoracic disorders.",
    indications: ["Unexplained shortness of breath (dyspnea)", "Chronic cough exceeding 3 to 8 weeks", "Recurrent lower respiratory infections", "Abnormal chest radiograph or CT scan findings", "Chest tightness and exercise limitations"],
    approach: "A thorough clinical evaluation including patient history, physical auscultation, spirometry/PFT, targeted radiological review, and physiological lung mechanics assessment."
  },
  {
    slug: "respiratory-medicine",
    title: "Respiratory Medicine & Allergy",
    shortDesc: "Targeted treatment for bronchial asthma, allergic bronchitis, COPD flare-ups, and occupational lung irritations.",
    icon: "Wind",
    highlights: ["Phenotyping severe asthma", "Biologic and inhaler therapy optimization", "Spirometry with reversibility testing", "Comprehensive trigger avoidance counseling"],
    fullDesc: "Respiratory Medicine addresses hyper-responsive airways, allergic airway diseases, occupational exposures, and progressive airflow limitations. We specialize in distinguishing adult-onset asthma from COPD, optimizing inhaler techniques, and preventing life-threatening exacerbations.",
    indications: ["Wheezing, chest tightness, or nighttime coughing", "Frequent need for emergency nebulization", "Seasonal respiratory flare-ups and allergy symptoms", "Declining stamina in chronic smokers"],
    approach: "Objective spirometry testing, fractional exhaled nitric oxide (FeNO) assessment, inhaler training, environmental mitigation, and step-up/step-down pharmacological care."
  },
  {
    slug: "sleep-medicine",
    title: "Sleep Medicine & Sleep Apnea",
    shortDesc: "Clinical evaluation of sleep-disordered breathing, loud snoring, excessive daytime somnolence, and CPAP therapy titration.",
    icon: "Moon",
    highlights: ["Overnight polysomnography assessment", "Obstructive Sleep Apnea (OSA) management", "CPAP/BiPAP compliance monitoring", "Cardio-respiratory risk reduction"],
    fullDesc: "Sleep Medicine focuses on breathing abnormalities during sleep that cause intermittent hypoxia, neurocognitive fatigue, and cardiovascular strain. Through proper sleep diagnostics, Dr. Acharya helps patients restore deep restorative sleep and protect long-term heart and brain health.",
    indications: ["Loud, habitual snoring with witnessed breath pauses", "Waking up gasping or choking for air", "Excessive daytime sleepiness and morning headaches", "Refractory hypertension and daytime fatigue"],
    approach: "Clinical screening (Epworth & STOP-Bang scores), overnight diagnostic sleep study (Polysomnography), physiological CPAP titration, and lifestyle modification."
  },
  {
    slug: "interventional-pulmonology",
    title: "Interventional Pulmonology",
    shortDesc: "Minimally invasive diagnostic and therapeutic bronchoscopy and ultrasound-guided pleural interventions.",
    icon: "ShieldAlert",
    highlights: ["Diagnostic & Video Bronchoscopy", "Bronchoalveolar Lavage (BAL)", "Endobronchial biopsy", "Thoracentesis & Pleural biopsy"],
    fullDesc: "Interventional Pulmonology bridges medicine and surgical procedures using endoscopes and ultrasound guidance to sample lung lesions, resolve airway obstructions, and safely evaluate mediastinal and pleural diseases with minimal patient discomfort.",
    indications: ["Hemoptysis (coughing up blood)", "Unexplained pulmonary nodules or infiltrates", "Persistent pleural effusion requiring fluid analysis", "Suspected endobronchial tumors"],
    approach: "High-definition video bronchoscopic visualization, conscious sedation, gentle tissue sampling, and rigorous post-procedure monitoring."
  },
  {
    slug: "pulmonary-rehabilitation",
    title: "Pulmonary Rehabilitation",
    shortDesc: "Structured physical conditioning, breathing retraining, and energy conservation for chronic lung patients.",
    icon: "HeartPulse",
    highlights: ["Pursed-lip breathing techniques", "Diaphragmatic muscle training", "Graded exercise regimens", "Nutritional and psychosocial support"],
    fullDesc: "Designed for individuals living with symptomatic COPD, pulmonary fibrosis, or bronchiectasis to improve exercise tolerance, reduce breathlessness, and enhance independence in daily activities.",
    indications: ["Breathlessness during routine walking or dressing", "Repeated hospitalizations for respiratory issues", "Muscle weakness associated with chronic lung disease"],
    approach: "Baseline 6-minute walk test, individualized aerobic and resistance conditioning, oxygen therapy management, and patient empowerment."
  },
  {
    slug: "smoking-cessation",
    title: "Smoking Cessation Clinic",
    shortDesc: "Evidence-based pharmacological support and behavioral therapy to overcome nicotine dependence safely.",
    icon: "Sparkles",
    highlights: ["Nicotine replacement therapies", "Behavioral trigger mapping", "Spirometry feedback", "Relapse prevention strategies"],
    fullDesc: "Overcoming tobacco addiction is the single most impactful step for respiratory and cardiovascular health. We offer non-judgmental, clinically guided cessation programs that double long-term success rates.",
    indications: ["Desire to quit smoking or vaping", "Repeated failed cessation attempts", "Early signs of chronic bronchitis or smoker's cough"],
    approach: "Fagerström dependence score, medical therapy (NRT / varenicline / bupropion when appropriate), and structured counseling follow-ups."
  }
];

export const conditionsData = [
  {
    slug: "asthma",
    title: "Bronchial Asthma",
    shortDesc: "A chronic inflammatory disorder of the airways causing recurring wheezing, chest tightness, and shortness of breath.",
    severity: "Common / Manageable",
    symptoms: ["Wheezing or whistling sounds when exhaling", "Coughing worse at night or early morning", "Shortness of breath during exertion", "Chest tightness and difficulty breathing"],
    diagnosis: ["Spirometry with bronchodilator reversibility", "FeNO testing (where available)", "Allergy skin prick / IgE evaluation", "Peak Expiratory Flow (PEF) charting"],
    treatments: ["Inhaled Corticosteroids (ICS) as cornerstone therapy", "Long-Acting Beta Agonists (LABA)", "Fast-acting reliever inhalers", "Targeted biologic therapies for severe eosinophilic asthma", "Trigger avoidance (dust mites, pollen, smoke)"],
    whenToConsult: "Consult immediately if you wake at night struggling for breath, use your blue reliever inhaler more than twice a week, or your daily activities are limited by breathlessness."
  },
  {
    slug: "copd",
    title: "Chronic Obstructive Pulmonary Disease (COPD)",
    shortDesc: "A progressive lung condition encompassing chronic bronchitis and emphysema, primarily caused by smoking or biomass smoke exposure.",
    severity: "Chronic / Progressive",
    symptoms: ["Persistent cough with significant sputum production", "Progressive breathlessness during daily chores", "Frequent respiratory infections in winter", "Fatigue, weight loss, and morning headaches"],
    diagnosis: ["Post-bronchodilator spirometry (FEV1/FVC < 0.70)", "High-Resolution CT (HRCT) of the chest", "Arterial Blood Gas (ABG) analysis", "6-minute walk test for exercise desaturation"],
    treatments: ["Long-Acting Muscarinic Antagonists (LAMA) and LABA inhalers", "Pulmonary rehabilitation and breathing exercises", "Annual influenza and pneumococcal vaccinations", "Long-term oxygen therapy (LTOT) for severe resting hypoxemia", "Non-Invasive Ventilation (NIV) for hypercapnic failure"],
    whenToConsult: "Seek early medical evaluation if you are over 40 with a history of smoking or chulha/smoke exposure and experience gradually worsening breathlessness."
  },
  {
    slug: "interstitial-lung-disease",
    title: "Interstitial Lung Disease (ILD)",
    shortDesc: "A diverse group of over 200 disorders causing progressive inflammation and scarring (fibrosis) of the lung tissue.",
    severity: "Specialized / Complex",
    symptoms: ["Dry, persistent, non-productive cough", "Gradual onset of shortness of breath on mild exertion", "Clubbing (rounding) of fingernails", "Generalized joint pain, muscle aches, or skin rashes in connective tissue disease"],
    diagnosis: ["High-Resolution Chest CT (HRCT Thorax)", "Full Pulmonary Function Tests with DLCO (Diffusion Capacity)", "Comprehensive Autoimmune Serology panel", "Bronchoalveolar Lavage (BAL) and multidisciplinary discussion"],
    treatments: ["Immunosuppressive medications (steroids, mycophenolate, azathioprine)", "Antifibrotic medications (Pirfenidone, Nintedanib) for progressive fibrosing ILDs", "Supplemental ambulatory oxygen", "Pulmonary rehabilitation"],
    whenToConsult: "Consult a pulmonary specialist if you have a persistent dry cough with unexplained exertional breathlessness, especially if you have rheumatoid arthritis or scleroderma."
  },
  {
    slug: "sleep-apnea",
    title: "Obstructive Sleep Apnea (OSA)",
    shortDesc: "Repeated airway collapse during sleep leading to oxygen drops, frequent micro-arousals, and heavy daytime fatigue.",
    severity: "High Cardiovascular Impact",
    symptoms: ["Loud, persistent snoring", "Choking, snorting, or gasping sounds during sleep reported by bed partner", "Excessive daytime somnolence and falling asleep while reading or driving", "Morning dry mouth, sore throat, and tension headaches", "Difficulty concentrating and mood swings"],
    diagnosis: ["Level 1 In-lab Polysomnography (Sleep Study)", "Home Sleep Apnea Testing (HSAT)", "Upper airway anatomical evaluation", "Epworth Sleepiness Scale evaluation"],
    treatments: ["Continuous Positive Airway Pressure (CPAP / Auto-CPAP) therapy", "Bilevel Positive Airway Pressure (BiPAP) for complex sleep disorders", "Weight reduction and positional therapy", "Oral appliance therapy for mild cases"],
    whenToConsult: "Consult if your partner notes pauses in your breathing, or if you wake up unrefreshed despite 7-8 hours in bed."
  },
  {
    slug: "pulmonary-fibrosis",
    title: "Idiopathic Pulmonary Fibrosis (IPF)",
    shortDesc: "A specific chronic, progressive fibrosing interstitial pneumonia of unknown etiology occurring primarily in older adults.",
    severity: "Serious / Progressive",
    symptoms: ["Progressive shortness of breath on exertion", "Stubborn, dry hacking cough", "Velcro-like crackles on chest examination", "Significant fatigue and loss of appetite"],
    diagnosis: ["HRCT showing typical UIP pattern (honeycombing, traction bronchiectasis)", "Exclusion of known causes (environmental, drugs, connective tissue diseases)", "Multidisciplinary team consensus"],
    treatments: ["Antifibrotic medications (Pirfenidone, Nintedanib) to slow decline in vital capacity", "Prompt management of respiratory infections", "Ambulatory oxygen therapy", "Evaluation for lung transplantation in eligible candidates"],
    whenToConsult: "Prompt consultation with a pulmonologist experienced in ILD/IPF is critical for timely initiation of antifibrotic therapies."
  },
  {
    slug: "pneumonia",
    title: "Pneumonia & Lower Respiratory Infections",
    shortDesc: "Acute infection of the pulmonary parenchyma caused by bacteria, viruses, or atypical pathogens requiring timely medical therapy.",
    severity: "Acute Medical Condition",
    symptoms: ["High fever with shaking chills", "Cough producing yellow, green, or rusty sputum", "Pleuritic (sharp) chest pain worsened by deep inhalation", "Rapid breathing, confusion (especially in elderly patients)"],
    diagnosis: ["Chest X-ray / low-dose CT chest", "Sputum Gram stain and culture", "Complete blood count and inflammatory markers (CRP, Procalcitonin)", "Blood cultures and pulse oximetry"],
    treatments: ["Targeted empirical and organism-specific antibiotics", "Hydration and antipyretics", "Supplemental oxygen therapy if SpO2 falls below 93%", "Inpatient hospital care for high CURB-65 scores"],
    whenToConsult: "Seek urgent medical attention if high fever is accompanied by breathlessness, chest pain, blue lips, or confusion."
  },
  {
    slug: "tuberculosis",
    title: "Pulmonary & Extrapulmonary Tuberculosis (TB)",
    shortDesc: "Infectious bacterial disease caused by Mycobacterium tuberculosis, requiring precise diagnostic confirmation and strict adherence to antitubercular therapy.",
    severity: "Curable with Complete Regimen",
    symptoms: ["Cough lasting more than 2 weeks", "Hemoptysis (blood-streaked sputum)", "Low-grade evening fever and drenching night sweats", "Unexplained weight loss and chronic anorexia"],
    diagnosis: ["CBNAAT / GeneXpert for rapid MTB detection and Rifampicin resistance", "Sputum smear microscopy (AFB) and liquid mycobacterial culture (MGIT)", "Chest radiography showing cavitary lesions or apical infiltrates", "Mantoux / Interferon Gamma Release Assay (IGRA)"],
    treatments: ["Standard first-line anti-TB therapy (HRZE) under strict monitoring", "Second-line regimens for multidrug-resistant (MDR-TB)", "Liver function monitoring during therapy", "Nutritional supplementation and contact screening"],
    whenToConsult: "Any cough exceeding 2 weeks with evening fevers or weight loss requires immediate pulmonary testing to prevent transmission and lung destruction."
  },
  {
    slug: "lung-cancer",
    title: "Lung Cancer Evaluation & Staging",
    shortDesc: "Early radiological detection, endobronchial biopsy, staging, and comprehensive pulmonary care for thoracic malignancies.",
    severity: "Critical / Oncology Liaison",
    symptoms: ["New cough that won't go away or change in chronic smoker's cough", "Coughing up blood, even in small amounts", "Hoarseness, persistent wheezing, or chest pain", "Unexplained loss of weight and bone pain"],
    diagnosis: ["Contrast-Enhanced CT (CECT) of chest and upper abdomen", "Flexible Bronchoscopy with endobronchial biopsy / brushings", "USG-guided transthoracic lung biopsy", "PET-CT scan for TNM staging"],
    treatments: ["Precision diagnostic tissue acquisition for molecular testing (EGFR, ALK, PD-L1)", "Multidisciplinary thoracic oncology board planning", "Palliative bronchoscopic airway debulking", "Supportive pulmonary symptom control"],
    whenToConsult: "Smokers or non-smokers with sudden hemoptysis, recurrent unresolving pneumonia, or an incidental lung nodule on X-ray need rapid specialist evaluation."
  },
  {
    slug: "pleural-effusion",
    title: "Pleural Effusion & Pleural Diseases",
    shortDesc: "Abnormal accumulation of fluid between the layers of the pleura due to infection, tuberculosis, malignancy, or heart/kidney conditions.",
    severity: "Requires Procedure & Analysis",
    symptoms: ["Sharp chest pain aggravated by deep breathing or coughing", "Shortness of breath that worsens when lying flat", "Persistent dry cough", "Accompanying fever or generalized swelling"],
    diagnosis: ["Point-of-Care Thoracic Ultrasound (Lung USG)", "Diagnostic Thoracentesis (pleural tap)", "Biochemical fluid analysis (Light's criteria: transudate vs exudate)", "Pleural fluid ADA, cytology, cell count, and GeneXpert"],
    treatments: ["Therapeutic pleural aspiration for symptom relief", "Intercostal chest drain (ICD) / pigtail catheter insertion for empyema", "Ultrasound-guided closed pleural biopsy", "Treatment of the underlying systemic etiology"],
    whenToConsult: "Consult immediately if you experience one-sided chest pain accompanied by increasing breathlessness."
  }
];

export const proceduresData = [
  {
    slug: "flexible-bronchoscopy",
    title: "Flexible Bronchoscopy",
    shortDesc: "Direct endoscopic visualization of the vocal cords, trachea, and bronchial tree using a thin, flexible scope with light and camera.",
    category: "Diagnostic & Interventional",
    indications: ["Unexplained hemoptysis (coughing blood)", "Non-resolving lung infiltrate or pneumonia", "Evaluation of suspected lung tumors", "Removal of mucus plugs or foreign bodies"],
    whatToExpect: "Performed under local topical anesthesia and conscious sedation. The flexible scope is passed smoothly through the nose or mouth. The procedure takes approximately 15 to 30 minutes, and patients are monitored for 1-2 hours before discharge.",
    advantages: ["Minimally invasive with rapid recovery", "Direct visual inspection of endobronchial airways", "Enables simultaneous sampling and therapeutic washing"],
    postProcedure: "Avoid eating or drinking for 2 hours until the throat numbness wears off. Mild throat soreness or light blood specks in phlegm may occur briefly."
  },
  {
    slug: "diagnostic-bronchoscopy",
    title: "Diagnostic Bronchoscopy & BAL",
    shortDesc: "Targeted sampling including Bronchoalveolar Lavage (BAL), brushings, and endobronchial biopsies for definitive microbiological and pathological diagnosis.",
    category: "Diagnostic Precision",
    indications: ["Immunocompromised patients with pulmonary infections", "Suspected fungal, mycobacterial, or atypical infections", "Interstitial lung disease evaluation", "Cytological assessment of airway lesions"],
    whatToExpect: "Sterile saline is gently instilled into a targeted lung segment and aspirated back (BAL) to harvest cellular material for molecular, microbiological, and cytological testing.",
    advantages: ["Extremely high diagnostic yield for elusive infections", "Differentiates infection from drug toxicity in immunocompromised hosts", "Safe and reproducible"],
    postProcedure: "Rest for the remainder of the day. Routine vital monitoring and follow-up consultation to review laboratory and histopathology results."
  },
  {
    slug: "pleural-aspiration",
    title: "Pleural Aspiration (Thoracentesis)",
    shortDesc: "Gentle removal of excess fluid from the pleural space surrounding the lungs using a fine needle under local anesthesia.",
    category: "Diagnostic & Therapeutic",
    indications: ["Unexplained pleural effusion requiring fluid testing", "Significant breathlessness caused by fluid compressing the lung", "Suspected pleural infection (empyema) or tubercular pleurisy"],
    whatToExpect: "The patient is seated comfortably leaning forward. After ultrasound localization and skin numbing, a fine needle or catheter is inserted between the ribs. Fluid is withdrawn smoothly for testing or immediate breathlessness relief.",
    advantages: ["Immediate relief from respiratory distress", "Critical diagnostic fluid analysis (Light's criteria, ADA, GeneXpert)", "Performed as a safe day-care procedure"],
    postProcedure: "A post-procedure chest check or ultrasound confirms lung expansion. Light activity can be resumed the same day."
  },
  {
    slug: "pleural-biopsy",
    title: "Pleural Biopsy",
    shortDesc: "Percutaneous tissue sampling of the parietal pleura to diagnose exudative pleural effusions, tubercular pleuritis, and pleural malignancies.",
    category: "Tissue Diagnostics",
    indications: ["Exudative pleural effusion of unknown cause after diagnostic tap", "High suspicion of pleural tuberculosis or mesothelioma", "Thickened pleura observed on thoracic ultrasound or CT"],
    whatToExpect: "Under ultrasound guidance and local anesthesia, a specialized biopsy needle (such as Abrams needle) is used to obtain small tissue samples from the pleural lining.",
    advantages: ["Significantly higher yield than fluid cytology alone for pleural TB", "Avoids major surgical thoracotomy", "Fast turnaround for definitive histopathology"],
    postProcedure: "Pressure dressing applied with 2 to 4 hours of observation. Simple pain relievers if mild chest wall ache occurs."
  },
  {
    slug: "lung-ultrasound",
    title: "Point-of-Care Thoracic Ultrasound (LUS)",
    shortDesc: "Radiation-free, bedside sonographic examination of the chest wall, pleura, and lung parenchyma.",
    category: "Non-Invasive Diagnostic Imaging",
    indications: ["Bedside detection of pleural effusion and volume estimation", "Diagnosis of pneumothorax (air leak)", "Distinguishing interstitial syndrome (pulmonary edema vs fibrosis)", "Real-time procedural guidance"],
    whatToExpect: "Completely painless and non-invasive. Acoustic gel is applied to the chest wall, and a specialized transducer probe is moved across ribs.",
    advantages: ["Zero ionizing radiation (safe for repeat monitoring and pregnancy)", "Real-time dynamic visualization of lung sliding and pleural fluid", "Significantly more sensitive than standard supine chest X-rays"],
    postProcedure: "No recovery time needed. Results are interpreted and explained immediately during the consultation."
  },
  {
    slug: "lung-biopsy",
    title: "USG-Guided Transthoracic Lung Biopsy",
    shortDesc: "Real-time ultrasound-directed fine-needle or core biopsy of peripheral lung masses and subpleural consolidations.",
    category: "Interventional Biopsy",
    indications: ["Peripheral lung nodules or masses abutting the chest wall", "Unresolved non-infectious consolidations", "Targeted tissue acquisition for molecular oncology testing"],
    whatToExpect: "Using ultrasound, the exact pathway avoiding major blood vessels is mapped. Under sterile local anesthesia, a core biopsy needle acquires tissue cylinders under continuous real-time guidance.",
    advantages: ["Exceptional accuracy with continuous visualization of the needle tip", "No radiation exposure during the intervention", "Lower complication rates compared to blind procedures"],
    postProcedure: "Post-procedure monitoring with ultrasound check. Patient rests quietly for 2-3 hours and can return home with clear instructions."
  }
];

export const blogArticles = [
  {
    slug: "understanding-asthma-vs-copd",
    title: "Asthma vs COPD: Understanding the Differences, Symptoms & Treatments",
    excerpt: "Both asthma and COPD affect your breathing, but they have distinct causes, progression paths, and management strategies. Learn how pulmonologists accurately distinguish them.",
    date: "October 18, 2024",
    readTime: "5 min read",
    category: "Patient Education",
    author: "Dr. Satyajit Acharya",
    content: `
Many patients visit the chest clinic complaining of chronic breathlessness and wheezing, wondering whether they have asthma or Chronic Obstructive Pulmonary Disease (COPD). While both are obstructive airway diseases, understanding their distinct clinical characteristics is essential for proper management.

### Key Differences at a Glance
1. **Age of Onset**: Asthma frequently begins during childhood or early adulthood, although adult-onset asthma is also well recognized. COPD typically develops after age 40, predominantly in individuals with a substantial smoking history or significant exposure to biomass smoke (such as domestic chulhas in Indian households).
2. **Reversibility**: In asthma, the airway obstruction is typically variable and largely reversible, either spontaneously or with bronchodilator medications. In COPD, the airflow limitation is largely fixed and progressive over time.
3. **Triggers**: Asthma attacks are frequently triggered by environmental allergens (dust mites, pollen, pet dander), viral infections, cold air, or physical exertion. COPD symptoms generally worsen with lower respiratory tract infections, severe air pollution, and weather shifts.

### Objective Diagnostic Testing: Spirometry
A spirometry test with bronchodilator reversibility testing is the international gold standard to differentiate these conditions. By measuring the Forced Expiratory Volume in 1 second (FEV1) and Forced Vital Capacity (FVC) before and after inhaling a fast-acting bronchodilator, we can objectively evaluate airway dynamics.

### Treatment Philosophy
Modern pulmonary medicine emphasizes tailored inhaler regimens:
- For asthma, Inhaled Corticosteroids (ICS) form the anti-inflammatory bedrock.
- For COPD, Long-Acting Muscarinic Antagonists (LAMA) and Long-Acting Beta Agonists (LABA) provide sustained bronchodilation, combined with pulmonary rehabilitation.

If you experience persistent breathlessness, avoid relying on over-the-counter cough syrups. A structured pulmonary assessment provides the correct diagnosis and preserves long-term lung function.
    `
  },
  {
    slug: "sleep-apnea-warning-signs",
    title: "Do You Snore Loudly? The Hidden Dangers of Obstructive Sleep Apnea",
    excerpt: "Snoring isn't just an annoying habit—it could be a sign of sleep apnea, a condition linked to high blood pressure, heart disease, and daytime exhaustion.",
    date: "September 05, 2024",
    readTime: "6 min read",
    category: "Sleep Medicine",
    author: "Dr. Satyajit Acharya",
    content: `
In many households, heavy snoring is dismissed as a humorous quirk or simply a sign of deep sleep. However, in medical reality, habitual, loud snoring is often the primary warning sign of Obstructive Sleep Apnea (OSA)—a serious sleep disorder where breathing repeatedly stops and restarts throughout the night.

### What Happens During Sleep Apnea?
During sleep, the muscles of the throat and upper airway relax. In individuals with OSA, the airway temporarily collapses or becomes completely blocked, preventing air from reaching the lungs. As blood oxygen levels drop, the brain senses impending suffocation and triggers a brief 'micro-arousal'—forcing the airway open, often accompanied by a loud snort, gasp, or choking sound. 

This cycle can repeat 20, 30, or even 60 times an hour, without the individual consciously remembering waking up.

### Red Flag Symptoms
- Loud, disruptive snoring heard in adjacent rooms.
- Witnessed episodes where breathing completely halts during sleep.
- Waking up gasping or choking for breath.
- Severe morning dry mouth, sore throat, or frontal headache.
- Excessive daytime sleepiness: nodding off while driving, during meetings, or while watching television.
- Mood changes, irritability, and diminished concentration.

### Cardiovascular Consequences
Sleep apnea is not simply a sleep issue; it is a major vascular risk factor. Each nighttime oxygen drop causes an adrenaline surge, elevating blood pressure. Untreated OSA significantly increases the risk of resistant hypertension, cardiac arrhythmias, stroke, and type 2 diabetes.

### Diagnosing and Treating Sleep Apnea
The definitive evaluation is an overnight **Polysomnography (Sleep Study)**, which measures brain waves, oxygen saturation, heart rate, and respiratory effort. 

The primary medical treatment is **Continuous Positive Airway Pressure (CPAP)**, a gentle and highly effective therapy that delivers pressurized room air through a comfortable mask to keep the airway open during sleep. Patients frequently report an immediate transformation: waking up refreshed, alert, and revitalized.
    `
  },
  {
    slug: "what-is-bronchoscopy-patient-guide",
    title: "A Patient's Guide to Flexible Bronchoscopy: What to Expect",
    excerpt: "Has your doctor advised a bronchoscopy? Demystifying the procedure, preparation, conscious sedation, and why it is a safe and vital diagnostic tool.",
    date: "August 12, 2024",
    readTime: "4 min read",
    category: "Procedures & Diagnostics",
    author: "Dr. Satyajit Acharya",
    content: `
When a doctor recommends a 'bronchoscopy', it is completely natural for patients and family members to feel apprehensive. Understanding the purpose of the procedure and how it is carried out can alleviate anxiety and ensure a smooth experience.

### What is a Flexible Bronchoscopy?
A flexible bronchoscopy is a specialized examination that allows the pulmonologist to look inside your airways (larynx, trachea, and bronchi) using a thin, flexible tube with a high-definition video camera and lighting system at its tip.

### Common Reasons for Bronchoscopy
- Investigating persistent, unexplained coughing or hemoptysis (blood in sputum).
- Evaluating abnormal shadows, nodules, or masses seen on chest CT scans.
- Taking washings (Bronchoalveolar Lavage / BAL) to identify complex infections like tuberculosis or fungal organisms.
- Obtaining microscopic tissue samples (biopsies) from suspicious airway lesions.

### Is the Procedure Painful?
No. The procedure is performed using **local topical anesthesia** (lidocaine spray) to thoroughly numb your throat, along with mild conscious sedation to keep you relaxed and calm. You will remain breathing on your own throughout. Most patients experience only a temporary sensation of throat fullness or a mild urge to cough, which subsides as the local anesthetic takes effect.

### Recovery and Aftercare
The actual bronchoscopy usually takes only 15 to 30 minutes. Following the procedure:
- You will rest in the day-care observation area for 1 to 2 hours.
- You must refrain from drinking or eating until the throat numbness wears off (usually about 2 hours) to prevent choking.
- A slight throat tickle or minor blood streaks in saliva are completely normal and resolve within 24 hours.

Flexible bronchoscopy is one of the safest and most informative procedures in modern respiratory medicine, providing prompt answers that guide life-saving therapies.
    `
  }
];

export const faqsData = [
  {
    question: "Where does Dr. Satyajit Acharya consult in Bhubaneswar?",
    answer: "Dr. Satyajit Acharya is associated with SUM Ultimate Medicare (K-8, Kalinga Nagar, Ghatikia, Bhubaneswar – 751003) for comprehensive pulmonary OPD, bronchoscopy, and inpatient care. Patients can also enquire regarding evening outpatient consultations at Respitronics Advanced Chest Clinic (Dharma Vihar, Khandagiri)."
  },
  {
    question: "What are Dr. Satyajit Acharya's primary qualifications?",
    answer: "Dr. Satyajit Acharya holds MBBS, DNB in Respiratory Diseases, and a prestigious Post-Doctoral Fellowship (PDF) in Pulmonology from the Christian Medical College (CMC), Vellore."
  },
  {
    question: "How can I book an appointment with Dr. Satyajit Acharya?",
    answer: "You can enquire for an appointment directly through our online appointment form on this website, call the SUM Ultimate Medicare appointment desk at +91 0674 3 500 500, or initiate a fast-track enquiry via WhatsApp on +91 93218 62521."
  },
  {
    question: "What should I bring to my first pulmonary consultation?",
    answer: "Please bring all prior chest X-rays, HRCT Thorax discs or films, recent blood reports, previous spirometry (PFT) printouts, and a complete list of current medications and inhalers."
  },
  {
    question: "When should I see a pulmonologist for a cough?",
    answer: "Any cough lasting more than 3 weeks, cough associated with blood (hemoptysis), fever, unexplained weight loss, or shortness of breath warrants a thorough evaluation by a pulmonary specialist."
  },
  {
    question: "What is a sleep study (Polysomnography)?",
    answer: "A polysomnography is an overnight test that monitors physiological parameters while you sleep—including breathing patterns, oxygen saturation, heart rate, brain activity, and muscle movements—to accurately detect obstructive sleep apnea and nocturnal hypoxemia."
  }
];


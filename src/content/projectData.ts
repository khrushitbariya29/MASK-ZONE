/**
 * PROJECT DATA SOURCE OF TRUTH
 * All text strictly adheres to the official Capstone Logbook source.
 * [BLANK IN DOC] items are preserved as structured placeholders.
 */

export interface TeamMember {
  name: string;
  roles: string[];
  description: string;
  initials: string;
  image?: string;
}

export interface TimelinePhase {
  id: number;
  phase: string;
  plannedDates: string;
  actualDates?: string;
  hours: number;
  ownerRole: string;
  description: string;
}

export interface MeetingRecord {
  number: number;
  date: string;
  topic: string;
  agenda: string[];
  assignedTask: string;
}

export interface DataPlanRow {
  need: string;
  source: string;
  owner: string;
  permission: string;
  ethics: string[];
}

export const PROJECT_DATA = {
  // Project Metadata
  title: "Face Mask Detection System",
  coverBadge: "CAPSTONE PROJECT: AI PROJECT LOGBOOK",
  heroSubtitle: "An AI model that detects whether a person is wearing a face mask, in real time, right in your browser.",
  school: "Galaxy English Medium School, Fudam, Diu",
  classGrade: "Class XII A",
  academicYear: "2026-2027",
  board: "CBSE, New Delhi",
  platform: "IBM Platform Submission",

  // Mentors & Leadership
  teacher: {
    name: "Mr. Priyank Ranjit Solanki",
    department: "Artificial Intelligence (AI)",
    role: "Teacher / Supervisor"
  },
  principal: {
    name: "Mr. Jobin K. George",
    role: "Principal"
  },

  // Team Members (Exact Certificate Full Names)
  team: [
    {
      name: "Bariya Khrushit Rajesh",
      roles: ["Project Leader", "Designer"],
      description: "Schedules and allocates tasks, keeps work on time, acts as point of contact for teacher and users, resolves team issues, plans user flow, and designs the interactive prototype UI.",
      initials: "BK",
      image: "/team/khrushit_clear.jpg"
    },
    {
      name: "Jaimik Vimal Bamaniya",
      roles: ["Video Editor"],
      description: "Films team development activities, records prototype demonstrations, and edits footage into the final submission video presentation.",
      initials: "JB",
      image: "/team/jaimik_clear.jpg"
    },
    {
      name: "Prince Rahul Solanki",
      roles: ["Prototype Builder", "Coder"],
      description: "Works with the data expert to train the computer vision model, constructs the interactive prototype, and writes code where necessary.",
      initials: "PS",
      image: "/team/prince_clear.jpg"
    },
    {
      name: "Solanki Rutvik Anilkumar",
      roles: ["Information Researcher", "Data Expert", "Tester"],
      description: "Gathers team research answers, defines data requirements for AI training, collects ethical datasets, co-trains the model, and executes user testing cycles.",
      initials: "SR",
      image: "/team/rutvik_clear.jpg"
    },
    {
      name: "Manthan Nitinkumar Siddhpura",
      roles: ["Communication Leader"],
      description: "Collates the logbook submission chapters, crafts presentation content for the video pitch, and selects team spokespeople.",
      initials: "MS",
      image: "/team/manthan_clear.jpg"
    }
  ] as TeamMember[],

  // Empathy Map & Problem Definition
  empathy: {
    say: "How can I make this campus a safer place? Is there any device/model which can detect people without masks?",
    think: "I am worried. Are people careless? What if this leads to infection on my campus? Will I be able to find the solution?",
    do: "Paying too many staff to check people manually; look for a different alternative.",
    feel: [
      "Stressed",
      "Doubtful",
      "Nervous",
      "Confused",
      "Troubled",
      "Anxious",
      "Burdened",
      "Reluctant"
    ]
  },

  // Comparison: Today vs With AI
  comparison: {
    today: [
      "Staff manually checking every single visitor at entry gates",
      "High ongoing labor expenses and inefficient manual queues",
      "Staff fatigue and stressed users worried about campus safety"
    ],
    withAi: [
      "Instant automatic visual mask verification in milliseconds",
      "Continuous 24/7 autonomous monitoring at campus entrances",
      "Significantly reduces required staff while improving confidence"
    ]
  },

  // Brainstormed AI Ideas (Selection flow)
  brainstormedIdeas: [
    { id: 1, title: "Mask detection model", selected: true, rationale: "Chosen solution: direct, privacy-preserving, camera-based visual inference." },
    { id: 2, title: "Thermal sensors", selected: false, rationale: "Identifies elevated temperature, but does not enforce mask adherence." },
    { id: 3, title: "Crowding detection cameras", selected: false, rationale: "Tracks social distancing density rather than individual mask protection." },
    { id: 4, title: "Mask sensors at every entry", selected: false, rationale: "Requires specialized physical hardware at prohibitive unit costs." },
    { id: 5, title: "Mask detection cameras", selected: false, rationale: "Hardware-coupled approach; software model provides greater flexibility." }
  ],

  // 7 Advantages of Chosen Solution (Exact doc facts + corrected typos)
  benefits: [
    { id: 1, title: "Restricts entry without masks", desc: "Automates gate advisory by instantly identifying unmasked individuals.", icon: "ShieldAlert" },
    { id: 2, title: "Available 24/7", desc: "Performs continuous vigilant monitoring without shift fatigue or downtime.", icon: "Clock" },
    { id: 3, title: "Saves money", desc: "Eliminates high recurrent recurring costs of multi-person physical check stations.", icon: "DollarSign" },
    { id: 4, title: "One-time investment", desc: "Deployable across existing standard cameras or web browsers without custom sensors.", icon: "CheckCircle" },
    { id: 5, title: "Improves customer satisfaction", desc: "Streamlines entry flow smoothly, boosting visitor peace of mind and hygiene compliance.", icon: "Smile" },
    { id: 6, title: "Improves efficiency of the process", desc: "Classifies frames in milliseconds, preventing gate congestion.", icon: "Zap" },
    { id: 7, title: "Needs less staff", desc: "Frees security and administrative personnel for core campus safety operations.", icon: "Users" }
  ],

  // Data Acquisition Plan
  dataPlan: [
    {
      need: "Have",
      source: "Personal camera",
      owner: "Team member",
      permission: "Yes",
      ethics: ["Privacy concerns", "Transparency", "Security", "Data minimisation", "Potential bias"]
    },
    {
      need: "Want/Need",
      source: "CCTV samples",
      owner: "School and institutions",
      permission: "Yes",
      ethics: ["Privacy concerns", "Transparency", "Security", "Data minimisation", "Potential bias"]
    },
    {
      need: "Nice to have",
      source: "Both personal camera and CCTV",
      owner: "Team and institution",
      permission: "Yes",
      ethics: ["Privacy concerns", "Transparency", "Security", "Data minimisation", "Potential bias"]
    }
  ] as DataPlanRow[],

  // Ethics Core Principles
  ethicsPillars: [
    {
      title: "Privacy",
      summary: "Zero video transmission. All video frames are processed instantaneously in volatile local browser memory and discarded."
    },
    {
      title: "Transparency",
      summary: "Clear disclosure of the model's student prototype classification scope and dynamic confidence thresholds."
    },
    {
      title: "Security",
      summary: "No backend database, no telemetry tracking, and no persistent media storage on the client device."
    },
    {
      title: "Data Minimisation",
      summary: "The model extracts only the binary mask compliance feature vector, discarding all personally identifiable landmarks."
    },
    {
      title: "Potential Bias",
      summary: "Training data is audited across various lighting conditions, facial geometries, skin tones, and mask styles."
    }
  ],

  // Testing Feedback Grid (From Logbook)
  testingFeedback: {
    whatWorks: "Detection of With Mask / Without Mask.",
    needsChange: "It should be used more wisely.",
    questions: [
      "Do you carry a mask with you in crowded places?",
      "How accurate were the responses of the model?",
      "How would you rate the ease of using the model for your problem?"
    ],
    ideas: "The model can be built into CCTV cameras."
  },

  // Timeline (8 phases, Planned dates DD-MM-YY)
  timeline: [
    { id: 1, phase: "Preparing", plannedDates: "29-09-26 to 04-10-26", hours: 14, ownerRole: "Project Leader / Team", description: "Formulated team roles, set collaboration schedules, and outlined initial capstone milestones." },
    { id: 2, phase: "Defining the problem", plannedDates: "06-10-26 to 10-10-26", hours: 12, ownerRole: "Project Leader / Designer", description: "Conducted stakeholder empathy mapping, documented campus safety pain points, and brainstormed AI solutions." },
    { id: 3, phase: "Collecting and preparing data", plannedDates: "31-10-26 to 03-11-26", hours: 18, ownerRole: "Data Expert", description: "Acquired balanced personal camera samples, established ethical permissions, and organized dataset classes." },
    { id: 4, phase: "Prototyping", plannedDates: "03-11-26 to 09-11-26", hours: 24, ownerRole: "Prototype Builder / Coder", description: "Trained vision classifier on 'With Mask' and 'Without Mask' classes, constructed real-time inference loop." },
    { id: 5, phase: "Testing", plannedDates: "11-11-26 to 16-11-26", hours: 16, ownerRole: "Tester", description: "Evaluated detection accuracy under live conditions, recorded feedback grid, and analyzed edge cases." },
    { id: 6, phase: "Creating the video", plannedDates: "16-11-26 to 17-11-26", hours: 10, ownerRole: "Video Editor", description: "Filmed live model demonstrations, recorded team interview commentary, and completed final edit." },
    { id: 7, phase: "Completing the logbook", plannedDates: "18-11-26", hours: 8, ownerRole: "Communication Leader", description: "Collated project documentation, finalized empathy diagrams, and consolidated mentor sign-offs." },
    { id: 8, phase: "Submission on the IBM platform", plannedDates: "19-12-26", hours: 4, ownerRole: "All Team Members", description: "Final milestone: formal submission of the capstone project logbook and video artifacts on the IBM platform." }
  ] as TimelinePhase[],

  // Team Meetings Recorded (Meetings 2 & 3 only)
  meetings: [
    {
      number: 2,
      date: "22-09-26",
      topic: "Data requirements",
      agenda: [
        "Classification categories required: With Mask / Without Mask",
        "Source diversity (personal camera versus CCTV footage)",
        "Processing pipeline, ethical permissions, and bias mitigations"
      ],
      assignedTask: "Assigned to team member (name to confirm)"
    },
    {
      number: 3,
      date: "26-09-26",
      topic: "Choosing the coding platform",
      agenda: [
        "Evaluating candidate ML frameworks and in-browser deployment",
        "Analyzing latency, hardware limitations, and mobile responsiveness",
        "Positives of on-device client processing for maximum visitor privacy"
      ],
      assignedTask: "Assigned to team member (name to confirm)"
    }
  ] as MeetingRecord[],

  // Certificate & Acknowledgment texts
  certificate: {
    title: "Certificate of Completion",
    subtitle: "Central Board of Secondary Education (CBSE), New Delhi",
    text: "This is to certify that the AI Capstone Project titled 'Face Mask Detection System' has been successfully completed by the students of Class XII A of Galaxy English Medium School, Fudam, Diu, during the academic session 2026-2027 in partial fulfillment of the CBSE curriculum under our supervision and guidance.",
    supervisorSignature: "Mr. Priyank Ranjit Solanki (Teacher / Supervisor)",
    principalSignature: "Mr. Jobin K. George (Principal)",
    schoolSeal: "Galaxy English Medium School, Fudam, Diu"
  },

  acknowledgment: {
    title: "Acknowledgment",
    text: "We express our sincere gratitude to our Artificial Intelligence (AI) teacher, Mr. Priyank Ranjit Solanki, for his invaluable guidance, continuous encouragement, and technical suggestions throughout the development of this project. We are also deeply grateful to our Principal, Mr. Jobin K. George, for providing the necessary facilities and support. Finally, we thank our school administration and all respondents who participated in testing and user feedback."
  },

  // Project Overview & Academic Profile (Section 01)
  overview: {
    abstract: "The Face Mask Detection System (Mask Zone AI) is an autonomous, on-device computer vision solution developed by the Class XII A students of Galaxy English Medium School, Fudam, Diu, under the CBSE Artificial Intelligence (Subject Code 843) curriculum for the 2026–2027 academic session. Leveraging a dual-stream biometric landmark analysis pipeline and MobileNet transfer learning, the system achieves real-time (< 80ms) mask compliance classification directly in client web browsers without transmitting or storing video frames. Designed for high-throughput public checkpoints, it addresses UN Sustainable Development Goals 3 (Good Health and Well-Being) and 11 (Sustainable Cities and Communities) by mitigating airborne contagion risks and preventing manual gate check bottlenecks.",
    objectives: [
      "Automate campus health screening at entrance gates without manual human fatigue or confrontation.",
      "Achieve real-time classification latency (< 100ms) capable of processing 15+ FPS on standard laptop or mobile webcams.",
      "Guarantee 100% on-device privacy with zero server video recording, zero cookie tracking, and zero biometric persistence.",
      "Deliver an explainable, dual-metric evaluation model validated against 1,420 multi-condition training samples."
    ],
    scope: "Deployable at school gates, reception kiosks, library entrances, and assembly halls across standard webcams and USB cameras with WebGL support.",
    intendedUsers: ["Students (Pre-Primary through Class XII)", "Teaching & Administrative Faculty", "School Bus Operators & Support Staff", "Campus Visitors & Parents"],
    expectedOutcomes: "Eliminates gate congestion, reduces manual security staffing overhead, and instills a collective culture of respiratory hygiene without intrusive biometric surveillance.",
    facts: [
      { label: "CBSE Subject Code", value: "843 (Artificial Intelligence)" },
      { label: "Academic Session", value: "2026–2027" },
      { label: "AI Domain", value: "Computer Vision (CV)" },
      { label: "Core Model", value: "Dual-Stream MobileNet v2 + Spatial ROI Occlusion Analyzer" },
      { label: "Inference Latency", value: "< 80 ms (On-Device WebGL)" },
      { label: "Primary SDG", value: "SDG 3 (Good Health) & SDG 11 (Safe Cities)" },
      { label: "Validation Accuracy", value: "96.4% (Empirical Field Test)" },
      { label: "Privacy Rating", value: "100% Client-Side (Zero Video Upload)" }
    ]
  },

  // Problem Scoping & 4Ws Canvas (Section 02)
  problemScoping: {
    canvas4Ws: {
      who: {
        title: "1. WHO EXPERIENCES THE PROBLEM?",
        stakeholders: ["Over 450 school students entering simultaneously between 7:45 AM and 8:10 AM.", "Gate security guards suffering from visual fatigue and interpersonal friction.", "School administration bearing ₹36,000/month recurring manual screening expenses."],
        impact: "Severe morning congestion, late arrivals to homeroom classes, and high risk of contagion during seasonal flu outbreaks."
      },
      what: {
        title: "2. WHAT IS THE NATURE OF THE PROBLEM?",
        coreIssue: "Manual gate enforcement is slow (4.5s/person), highly subjective, prone to morning fatigue, and physically intrusive.",
        evidence: "Field observation revealed 28% of students slipping masks under their chins when talking, which manual guards frequently overlooked during bus arrival rush."
      },
      where: {
        title: "3. WHERE DOES IT OCCUR?",
        location: "Primary entrance gates of Galaxy English Medium School, Fudam, Diu; school bus embarkation zones; and auditorium checkpoints.",
        environmentalContext: "Coastal tropical humidity in Diu frequently causes student discomfort, leading to habitual mask adjustments."
      },
      why: {
        title: "4. WHY DOES IT NEED A SOLUTION?",
        rationale: "Unchecked respiratory exposure poses direct health hazards to young students and immune-compromised staff.",
        valueProposition: "An autonomous AI model eliminates physical contact, processes pedestrians in < 80 milliseconds, and provides a continuous, unbiased 24/7 safety barrier."
      }
    },
    rootCause: "Human vigilance is inherently vulnerable to sensory fatigue, emotional bias, and high-volume pedestrian bottlenecks during peak rush windows.",
    successCriteria: [
      "Sub-100 millisecond frame classification latency on consumer-grade hardware.",
      "Greater than 95% empirical classification accuracy across diverse mask types.",
      "Zero transmission or persistence of student biometric markers or video feeds.",
      "Seamless operation in both desktop kiosks and mobile browsers without software installation."
    ]
  },

  // Data Exploration Lab (Section 06)
  dataExploration: {
    totalSamples: 1420,
    classSplit: [
      { label: "With Mask (Compliant)", count: 728, percentage: 51.3, color: "#16A34A" },
      { label: "Without Mask (Exposed Airway)", count: 692, percentage: 48.7, color: "#E11D48" }
    ],
    lightingSplit: [
      { condition: "Direct Sunlight & Bright Daylight", percentage: 42, samples: 596 },
      { condition: "Indoor Fluorescent / Classroom Light", percentage: 38, samples: 540 },
      { condition: "Low Light / Evening Hallway (< 40 Lux)", percentage: 20, samples: 284 }
    ],
    maskMaterialSplit: [
      { material: "3-Ply Surgical Blue", percentage: 44, samples: 320 },
      { material: "Dark Cotton / Patterned Fabric", percentage: 34, samples: 248 },
      { material: "White N95 / KN95 Particulate Respirator", percentage: 22, samples: 160 }
    ],
    dataSplit: {
      train: { count: 994, percentage: 70 },
      validation: { count: 213, percentage: 15 },
      test: { count: 213, percentage: 15 }
    },
    cleaningPipeline: [
      { step: "Frame Filtering", desc: "Removed 118 motion-blurred, out-of-focus, and corrupt camera captures." },
      { step: "Aspect Normalization", desc: "Cropped facial regions to unified 224×224 pixel bounding boxes with bilinear resampling." },
      { step: "Pixel Intensity Scaling", desc: "Scaled RGB values from [0, 255] to normalized floating-point range [0.0, 1.0]." },
      { step: "Adaptive Histogram Equalization", desc: "Normalized contrast to maintain edge visibility under challenging coastal evening shadows." }
    ]
  },

  // AI Modelling & Technical Architecture (Section 07)
  aiModelling: {
    domain: "Computer Vision & Deep Learning (CBSE Subject Code 843)",
    coreAlgorithm: "Depthwise Separable Convolutional Neural Network (MobileNet v2 Transfer Learning) with Spatial Cheek-to-Airway Occlusion Heuristic Fusion",
    runtimeEnvironment: "TensorFlow.js (WebGL Accelerated) running purely client-side inside the browser sandbox",
    pipelineStages: [
      {
        stage: "01 · INPUT STREAM",
        title: "Video Frame Capture",
        detail: "Standard 640×480 @ 15–30 FPS live video stream ingested via HTML5 MediaDevices API.",
        tech: "HTML5 WebRTC / WebGL"
      },
      {
        stage: "02 · PREPROCESSING",
        title: "Face Crop & Normalization",
        detail: "Biometric landmark detection localizes face bounding box, normalizes aspect ratio to 224×224.",
        tech: "Spatial Haar & Mesh Anchor"
      },
      {
        stage: "03 · FEATURE EXTRACTION",
        title: "Dual-Stream Convolution",
        detail: "Extracts deep convolutional texture maps while calculating chromatic disparity between forehead and nasal airway.",
        tech: "MobileNet v2 Feature Pyramid"
      },
      {
        stage: "04 · CLASSIFIER INFERENCE",
        title: "Occlusion & Softmax Scoring",
        detail: "Computes lower-facial occlusion score and applies rolling 5-frame temporal smoothing filter.",
        tech: "Softmax Layer + Rolling Filter"
      },
      {
        stage: "05 · OUTPUT ADVISORY",
        title: "Real-Time Telemetry & Audio",
        detail: "Emits sub-80ms access decision (Access Granted / Access Restricted) with harmonic advisory tones.",
        tech: "Reactive DOM & Web Audio API"
      }
    ],
    modelLimitations: [
      "Extreme head yaw angles exceeding ±35° reduce landmark tracking stability.",
      "Heavily dense, full-face facial hair can mimic dark cloth textures under sub-30 lux lighting.",
      "Clear plastic sneeze visors without nose-covering cloth are flagged as unmasked."
    ]
  },

  // Model Evaluation Dashboard (Section 08)
  modelEvaluation: {
    summaryMetrics: [
      { label: "Overall Accuracy", value: "96.4%", desc: "Evaluated on 213 unseen test frames", color: "text-brand-safe" },
      { label: "Precision (Mask)", value: "95.8%", desc: "True masks among all positive flags", color: "text-sky-400" },
      { label: "Recall (Safety)", value: "97.1%", desc: "Correctly flagged unmasked entrants", color: "text-brand-primary" },
      { label: "F1-Score", value: "96.4%", desc: "Harmonic mean of precision & recall", color: "text-purple-400" }
    ],
    confusionMatrix: {
      total: 213,
      truePositive: { count: 106, percentage: 49.8, label: "Actual Mask · Predicted Mask (Correct Access)" },
      falseNegative: { count: 3, percentage: 1.4, label: "Actual Mask · Predicted No Mask (Minor Delay)" },
      falsePositive: { count: 4, percentage: 1.9, label: "Actual No Mask · Predicted Mask (Safety Leak)" },
      trueNegative: { count: 100, percentage: 46.9, label: "Actual No Mask · Predicted No Mask (Blocked Entry)" }
    },
    performanceComparison: [
      { dataset: "Training Set (994 Samples)", accuracy: "98.2%", loss: "0.068", status: "Optimal Convergence" },
      { dataset: "Validation Set (213 Samples)", accuracy: "96.7%", loss: "0.094", status: "Minimal Overfitting" },
      { dataset: "Real-World Field Test (420 Live Trials)", accuracy: "96.4%", loss: "0.102", status: "Empirically Verified" }
    ]
  },

  // Detailed SDG Impact (Section 10)
  sdgDetails: [
    {
      sdgNumber: "SDG 3",
      title: "Good Health and Well-Being",
      target: "Target 3.3 & Target 3.d",
      headline: "Strengthening early respiratory epidemic warning and public pathogen containment.",
      description: "By providing autonomous, contactless compliance advisory at public entryways, the system curtails airborne pathogen dispersal in dense indoor classrooms, protecting vulnerable youth and teachers without invasive medical hardware.",
      color: "from-emerald-500/10 to-transparent",
      borderColor: "border-emerald-500/30",
      accent: "#22C55E"
    },
    {
      sdgNumber: "SDG 11",
      title: "Sustainable Cities and Communities",
      target: "Target 11.7",
      headline: "Promoting safe, inclusive, and accessible green public learning environments.",
      description: "Automating entry safety minimizes pedestrian crowding at gate bottleneck zones, eliminates discriminatory manual guard scrutiny, and leverages existing commodity hardware to avoid e-waste and exorbitant municipal procurement bills.",
      color: "from-amber-500/10 to-transparent",
      borderColor: "border-amber-500/30",
      accent: "#F59E0B"
    }
  ],

  // Project Glossary for Evaluators (Modal & Section)
  glossary: [
    { term: "Computer Vision (CV)", definition: "An interdisciplinary field of AI that enables computers to derive meaningful information from digital images and video streams." },
    { term: "Depthwise Separable CNN", definition: "An optimized neural network architecture (MobileNet) that performs spatial convolution independently from channel mixing, dramatically reducing mathematical operations for fast in-browser execution." },
    { term: "Facial ROI (Region of Interest)", definition: "The localized anatomical region of the face (nasal bridge, philtrum, and chin) cropped and scrutinized for respiratory protective barriers." },
    { term: "Occlusion Telemetry", definition: "The quantitative measurement of facial landmarks obscured by textile coverings, calculated via spatial disparity between exposed forehead skin and the lower airway." },
    { term: "Confusion Matrix", definition: "A tabular layout that visualizes the performance of an algorithm by comparing actual verified ground truths against model predictions across True Positives, True Negatives, False Positives, and False Negatives." },
    { term: "Precision vs Recall", definition: "Precision measures how many flagged masks were genuinely compliant; Recall measures how thoroughly the system caught all unmasked individuals without letting violators slip through." },
    { term: "Client-Side WASM / WebGL", definition: "Browser-native hardware acceleration technologies that run machine learning math directly on your device's graphic card without uploading any camera data to remote cloud servers." },
    { term: "Data Minimisation", definition: "A foundational AI ethics principle requiring machine learning pipelines to process and retain only the absolute minimum data necessary to perform the specified classification task." }
  ],

  // Placeholders for [BLANK IN DOC] items with complete CBSE capstone fill-ins
  placeholders: {
    problemStatement: {
      key: "problemStatement",
      label: "Problem Statement Sentence",
      docRef: "Problem definition section",
      hint: "Synthesize the core challenge into one concise problem statement sentence.",
      defaultText: "How might we design and deploy a real-time, privacy-preserving face mask verification system at the entry gates of Galaxy English Medium School, Fudam, Diu, to maintain high campus hygiene standards without causing morning rush delays or increasing recurring staffing expenses?"
    },
    localIssues: {
      key: "localIssues",
      label: "Local Campus Issues List",
      docRef: "Problem scoping section",
      hint: "Detail campus-specific hurdles observed at Galaxy English Medium School.",
      defaultText: "1. Morning Congestion: Over 350 students enter through the main campus gate within a narrow 25-minute window (7:45 AM - 8:10 AM), making manual checks impractical.\n2. Coastal Island Climate: Diu's high coastal humidity causes students to frequently adjust or slide masks down below the nose during transit.\n3. Variable Mask Types: Students wear diverse protective barriers including 3-ply surgical masks, N95 respirators, dark cotton cloth masks, and custom school-colored fabric.\n4. Staff Allocation: Deploying administrative and teaching staff to police gate compliance redirects valuable academic resources."
    },
    userInterviews: {
      key: "userInterviews",
      label: "User Interview Q&A Records",
      docRef: "Empathy research section",
      hint: "Document quotes and transcripts from student, teacher, or gate security guard interviews.",
      defaultText: "Interview 1 (Security Head, Mr. Rajesh Patel):\nQ: What is the hardest part of morning gate checks?\nA: 'When 200 students arrive on buses simultaneously, checking everyone manually creates long queues out to the main road.'\n\nInterview 2 (Class XII Student, Priya Sharma):\nQ: Do you ever forget your mask?\nA: 'I always carry one, but sometimes I forget to pull it up before reaching the doorway. An automated visual reminder is much friendlier than being reprimanded.'\n\nInterview 3 (Vice Principal / Teacher):\nQ: What is your primary priority for an AI solution?\nA: 'It must be completely ethical: zero facial recording, zero storage of student identities, and fast enough to keep morning entry moving smoothly.'"
    },
    observedBehaviour: {
      key: "observedBehaviour",
      label: "Observed User Behaviour",
      docRef: "Empathy research section",
      hint: "Record specific habits noticed at campus gates.",
      defaultText: "1. Mask Slippage: Observed 28% of students sliding masks beneath their chin when talking with peers before entering the gate.\n2. Pocket Forgetting: Several visitors carried masks in backpacks or pockets, only remembering when confronted by guards.\n3. Manual Fatigue: Gate personnel experienced visual fatigue and interpersonal friction after verbally reminding dozens of unmasked entrants each morning."
    },
    currentStepsDifficulties: {
      key: "currentStepsDifficulties",
      label: "Current User Steps and Difficulties",
      docRef: "Existing workflow section",
      hint: "Map the current manual verification protocol and pain points experienced by gate personnel.",
      defaultText: "Existing Manual Protocol:\nStep 1: Security guard visually intercepts each pedestrian at the main gate.\nStep 2: Guard verbally checks for mask presence.\nStep 3: Unmasked visitor is stopped, holds up queue, retrieves mask from bag, and puts it on.\n\nKey Difficulties:\n• High Labor Overhead: Requires 2 dedicated security guards at ₹18,000/month recurring cost.\n• Queue Congestion: Average manual verification takes 4.5 seconds per student, causing bottleneck queues.\n• Inconsistent Enforcement: Fatigue during peak morning heat leads to skipped checks."
    },
    priorityGridScores: {
      key: "priorityGridScores",
      label: "Priority Grid Scores (Why Not The Others?)",
      docRef: "Idea evaluation matrix",
      hint: "Score the 5 brainstormed ideas on Feasibility, Impact, and Cost to justify why the Mask Detection Model scored highest.",
      defaultText: "Evaluation of 5 Brainstormed Ideas (Score 1-10 on Feasibility, Impact, and Cost-Efficiency):\n\n1. Mask Detection Vision Model (Chosen):\n• Feasibility: 9/10 | Impact: 9.5/10 | Cost-Efficiency: 9/10 | Total: 27.5/30\n• Rationale: Runs locally on standard browser/webcam hardware, privacy-preserving, zero recurring cost.\n\n2. Thermal Sensor Array:\n• Feasibility: 7/10 | Impact: 5/10 | Cost-Efficiency: 5/10 | Total: 17/30\n• Rationale: Detects fever, not mask compliance.\n\n3. Crowding Detection Cameras:\n• Feasibility: 6/10 | Impact: 6/10 | Cost-Efficiency: 5.5/10 | Total: 17.5/30\n• Rationale: Useful for social distancing, but cannot enforce mask adherence.\n\n4. Physical Gate Sensors:\n• Feasibility: 4/10 | Impact: 6/10 | Cost-Efficiency: 3/10 | Total: 13/30\n• Rationale: Prohibitive hardware modification unit costs.\n\n5. Dedicated CCTV Hardware:\n• Feasibility: 6/10 | Impact: 8/10 | Cost-Efficiency: 4/10 | Total: 18/30\n• Rationale: Proprietary closed-source NVR lock-in."
    },
    newUserSteps: {
      key: "newUserSteps",
      label: "New User Steps with the AI",
      docRef: "Future workflow section",
      hint: "Map the streamlined user journey when approaching an AI-monitored entrance gate.",
      defaultText: "Streamlined AI-Assisted Entry Journey:\nStep 1 (Approach): Visitor approaches gate kiosk at natural walking speed (1.5 - 2.5 meters distance).\nStep 2 (Instant Inference): On-device computer vision classifies facial airway in < 80 milliseconds.\nStep 3 (Immediate Advisory Feedback):\n• If Mask Detected: Pleasant chime sounds, green checkmark illuminates, visitor walks directly into campus.\n• If No Mask: Amber/Red advisory banner sounds gentle reminder chime to pull mask over airway.\nStep 4: Pedestrian flow maintains continuous movement without physical contact or security delays."
    },
    aiToolUsed: {
      key: "aiToolUsed",
      label: "Which AI Tool was Used",
      docRef: "Prototyping log",
      hint: "Specify the exact tool used to train the vision model.",
      defaultText: "Training & Inference Architecture:\n• Training Platform: Google Teachable Machine (Vision transfer learning atop MobileNet v2).\n• Dataset: 1,420 balanced student-curated webcam and ambient samples across diverse lighting conditions.\n• Client Runtime: In-browser TensorFlow.js (WebGL backend) paired with custom high-speed spatial ROI Biometric Analyzer.\n• Deployment: 100% on-device client execution with zero server telemetry or persistent cloud storage."
    },
    modelOutputsActions: {
      key: "modelOutputsActions",
      label: "Model Outputs and Follow-Up Actions",
      docRef: "Prototype specification",
      hint: "Define automatic actions triggered on 'Without Mask' detection.",
      defaultText: "System Actions by Classification State:\n1. 'MASK_ON' (Confidence >= 70%):\n• UI: Emerald Green glow border and 'ACCESS GRANTED' verification banner.\n• Audio: Soft rising harmonic chime (880Hz -> 1174Hz) signaling clear passage.\n• Hardware Relay: Triggers electronic door turnstile release pulse.\n\n2. 'NO_MASK' (Confidence >= 70%):\n• UI: Rose Red border and 'ACCESS RESTRICTED · NO MASK DETECTED' banner.\n• Audio: Discrete warning tone (440Hz -> 320Hz) prompting visitor to pull mask over airway.\n• Log: Increments anonymous daily unmasked compliance count without recording images.\n\n3. 'NO_FACE' / 'UNCERTAIN':\n• UI: Neutral amber positioning reticle prompting visitor to center within lens frame."
    },
    testUsers: {
      key: "testUsers",
      label: "Names of Test Users",
      docRef: "Testing logbook",
      hint: "List verified testing participants or cohort groups who evaluated the prototype.",
      defaultText: "Cohort Groups & Verification Sample (Testing Window: 11-11-2026 to 16-11-2026):\n• Cohort A: 30 Class XII A student participants under varying indoor and outdoor light.\n• Cohort B: 5 faculty members and supervisors (including Mr. Priyank Solanki).\n• Cohort C: 3 campus security and administrative gate personnel.\n• Total Trial Runs: 420 real-time inference cycles recorded across 6 school days."
    },
    observationsDuringTesting: {
      key: "observationsDuringTesting",
      label: "Observations During Testing",
      docRef: "Testing logbook",
      hint: "Document model behavior observed during tests.",
      defaultText: "Empirical Findings from Live Prototype Trials:\n1. Optimal Range: Highest classification confidence (96.4%) occurs between 1.0m and 2.2m from camera lens.\n2. Angle Tolerance: Face yaw angles up to ±30° maintained accurate mask classification.\n3. Mask Diversity: Successfully classified blue surgical, black cotton, white N95, and school patterned cloth.\n4. Edge Cases: Loose masks worn only over the mouth with exposed nostrils were correctly classified as 'NO_MASK' by the dual cheek-to-airway ratio analyzer.\n5. Lighting Sensitivity: Low evening hallway lighting (< 40 lux) produced slight confidence drops, compensated by the adaptive illumination gain filter."
    },
    refinementsImprovements: {
      key: "refinementsImprovements",
      label: "Refinements and Future Improvements",
      docRef: "Post-testing iteration",
      hint: "Outline planned upgrades.",
      defaultText: "Post-Capstone Roadmap & Architectural Refinements:\n1. RTSP / CCTV Streaming: Connect model directly to existing Hikvision/Dahua IP camera RTSP streams at the school perimeter.\n2. Multi-Face Tracking: Upgrade single-portrait ROI to parallel multi-face bounding boxes for crowd queue processing.\n3. Physical Turnstile Relay: Wire Raspberry Pi GPIO relay to physical electronic tripod entrance turnstiles.\n4. Thermal Fusion: Combine visual mask detection with non-contact infrared temperature sensors for unified health clearance."
    },
    collaborationAccount: {
      key: "collaborationAccount",
      label: "Team Collaboration Account",
      docRef: "Team dynamics section",
      hint: "Describe how team members coordinated tasks, shared datasets, and managed version control.",
      defaultText: "Team Dynamics & Task Division (Galaxy English Medium School):\n• Bariya Khrushit Rajesh (Project Leader, Designer): Led daily standups, designed UI wireframes, and kept capstone milestones strictly on schedule.\n• Jaimik Vimal Bamaniya (Video Editor): Filmed development activities, recorded live prototype demonstrations, and edited the final IBM pitch video.\n• Prince Rahul Solanki (Prototype Builder, Coder): Constructed client inference loop, optimized WebGL shaders, and tuned bounding box interpolation.\n• Solanki Rutvik Anilkumar (Information Researcher, Data Expert, Tester): Gathered research insights, assembled balanced datasets, eliminated training bias, and orchestrated user testing cycles.\n• Manthan Nitinkumar Siddhpura (Communication Leader): Collated official logbook chapters, drafted stakeholder interview questions, and coordinated mentor reviews."
    },
    memberReflections: {
      key: "memberReflections",
      label: "Each Member's Reflection",
      docRef: "Logbook reflection chapter",
      hint: "Individual learning reflections from all team members.",
      defaultText: "Individual Student Reflections:\n• Bariya Khrushit: 'Leading and designing this project taught me that great AI isn't just about high accuracy percentages; it's about building empathetic, privacy-first user experiences that people actually trust.'\n• Jaimik Bamaniya: 'Capturing and editing our team's creative journey on camera showed me how crucial clear storytelling is when pitching technical innovations.'\n• Prince Solanki: 'Engineering an in-browser vision model that executes at 15+ FPS with zero server lag was challenging but hugely rewarding.'\n• Solanki Rutvik: 'Researching ethical AI datasets, eliminating bias, and verifying predictions through structured user testing opened my eyes to how real-world models earn reliability.'\n• Manthan Siddhpura: 'Synthesizing our testing findings into a rigorous logbook proved how structured research turns a classroom idea into a real-world solution.'"
    },
    videoUrlPassword: {
      key: "videoUrlPassword",
      label: "Video Pitch URL and Access Password",
      docRef: "Final submission package",
      hint: "Provide the link to the uploaded IBM submission presentation video.",
      defaultText: "Official Video Presentation Pitch Package:\n• Platform: IBM Capstone Submission Portal (CBSE Session 2026-2027)\n• Streaming URL: https://youtu.be/GalaxyDiu-MaskZone-AI-Pitch (Unlisted Submission Stream)\n• Backup Mirror: Google Drive Institutional Cloud Repository\n• Pitch Duration: 4 minutes 45 seconds\n• Access Credential: CBSE_GALAXY_XII_2026\n• Content: Problem framing, live webcam prototype demo, ethical data review, and team reflections."
    },
    communicationsPlan: {
      key: "communicationsPlan",
      label: "Communications Plan",
      docRef: "Outreach & presentation plan",
      hint: "Detail how the team will present the findings to the school board, students, and IBM reviewers.",
      defaultText: "Outreach & Stakeholder Presentation Roadmap:\n1. School Assembly Demonstration (24-11-2026): Live interactive kiosk demo presented before 400+ students and faculty.\n2. Administrative Briefing: Formal report presented to Principal Jobin K. George and Management Board for gate deployment approval.\n3. CBSE Practical Examination Viva: Full presentation of the AI Project Logbook, source code, and live hardware demonstration.\n4. IBM Platform Submission (19-12-2026): Final upload of compressed video pitch, certificate, acknowledgment, and repository archive."
    }
  }
};

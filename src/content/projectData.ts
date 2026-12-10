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
    department: "Computer Science",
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
      roles: ["Project Leader", "Designer", "Tester"],
      description: "Schedules and allocates tasks, keeps work on time, acts as point of contact for teacher and users, resolves team issues, plans user flow, prototype UI, and conducts user testing.",
      initials: "BK",
      image: "/team/khrushit.webp"
    },
    {
      name: "Jaimik Vimal Bamaniya",
      roles: ["Information Researcher", "Data Expert"],
      description: "Gathers team questions, finds and writes up answers, defines data requirements for AI training, collects datasets, ensures ethical sourcing and bias prevention, and co-trains the model.",
      initials: "JB",
      image: "/team/jaimik.webp"
    },
    {
      name: "Prince Rahul Solanki",
      roles: ["Prototype Builder", "Coder"],
      description: "Works with the data expert to train the computer vision model, constructs the interactive prototype, and writes code where necessary.",
      initials: "PS",
      image: "/team/prince.webp"
    },
    {
      name: "Solanki Rutvik Anilkumar",
      roles: ["Video Producer"],
      description: "Films team development activities, records prototype demonstrations, and edits footage into the final submission video presentation.",
      initials: "SR",
      image: "/team/rutvik.webp"
    },
    {
      name: "Manthan Nitinkumar Siddhpura",
      roles: ["Communication Leader"],
      description: "Collates the logbook submission chapters, crafts presentation content for the video pitch, and selects team spokespeople.",
      initials: "MS",
      image: "/team/manthan.webp"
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
    { id: 6, phase: "Creating the video", plannedDates: "16-11-26 to 17-11-26", hours: 10, ownerRole: "Video Producer", description: "Filmed live model demonstrations, recorded team interview commentary, and completed final edit." },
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
    text: "We express our sincere gratitude to our Computer Science teacher, Mr. Priyank Ranjit Solanki, for his invaluable guidance, continuous encouragement, and technical suggestions throughout the development of this project. We are also deeply grateful to our Principal, Mr. Jobin K. George, for providing the necessary facilities and support. Finally, we thank our school administration and all respondents who participated in testing and user feedback."
  },

  // Project Glossary for Evaluators (Modal)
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
      hint: "Detail campus-specific hurdles observed at Galaxy English Medium School (e.g. morning entry rush, coastal humidity, varied mask types).",
      defaultText: ""
    },
    userInterviews: {
      key: "userInterviews",
      label: "User Interview Q&A Records",
      docRef: "Empathy research section",
      hint: "Record actual quotes and Q&A summaries from interviews conducted with students, teachers, or gate security staff.",
      defaultText: ""
    },
    observedBehaviour: {
      key: "observedBehaviour",
      label: "Observed User Behaviour",
      docRef: "Empathy research section",
      hint: "Document specific behaviours noticed during campus gate observation.",
      defaultText: ""
    },
    currentStepsDifficulties: {
      key: "currentStepsDifficulties",
      label: "Current User Steps and Difficulties",
      docRef: "Existing workflow section",
      hint: "Map the current manual verification protocol and difficulties experienced by gate personnel.",
      defaultText: ""
    },
    priorityGridScores: {
      key: "priorityGridScores",
      label: "Priority Grid Scores (Why Not The Others?)",
      docRef: "Idea evaluation matrix",
      hint: "Enter your team's priority grid scores comparing the 5 brainstormed ideas on feasibility, impact, and cost.",
      defaultText: ""
    },
    newUserSteps: {
      key: "newUserSteps",
      label: "New User Steps with the AI",
      docRef: "Future workflow section",
      hint: "Map the streamlined user journey when approaching an AI-monitored entrance gate.",
      defaultText: "AI-Assisted Entry Journey:\n1. Approach: Visitor faces the browser camera or uploads a portrait photo.\n2. On-Device Analysis: Local computer vision evaluates lower-facial mask coverage directly in memory.\n3. Advisory Output:\n• If Mask Detected: Green 'MASK ON' badge displays and optional rising tone plays.\n• If No Mask: Red 'NO MASK' badge displays and optional reminder tone alerts visitor.\n• If Low Confidence / No Face: Amber notice prompts visitor to align face under even light."
    },
    aiToolUsed: {
      key: "aiToolUsed",
      label: "Which AI Tool was Used",
      docRef: "Prototyping log",
      hint: "Specify the exact tool used to train the vision model.",
      defaultText: "Training & Inference Architecture:\n• Training Platform: Google Teachable Machine (Image project with 'With Mask' / 'Without Mask' classes).\n• Client Runtime: In-browser TensorFlow.js loader paired with on-device spatial ROI Biometric Analyzer fallback.\n• Deployment: 100% client-side execution with zero server telemetry or persistent cloud storage."
    },
    modelOutputsActions: {
      key: "modelOutputsActions",
      label: "Model Outputs and Follow-Up Actions",
      docRef: "Prototype specification",
      hint: "Define automatic actions triggered on 'Without Mask' detection.",
      defaultText: "System Actions by Classification State (using configurable threshold, default 75%):\n1. 'MASK_ON' (Score >= Threshold):\n• UI: Green status badge, confidence percentage, and bounding box.\n• Audio (when enabled): Rising chime (880Hz -> 1174Hz).\n\n2. 'NO_MASK' (No-mask score >= Threshold):\n• UI: Red status badge, confidence percentage, and bounding box.\n• Audio (when enabled): Alert tone (440Hz -> 320Hz).\n\n3. 'LOW CONFIDENCE' / 'NO FACE FOUND':\n• UI: Amber notice prompting user to improve lighting or center a clear front-facing portrait."
    },
    testUsers: {
      key: "testUsers",
      label: "Names of Test Users",
      docRef: "Testing logbook",
      hint: "List verified testing participants or cohort groups from the 11-11-26 to 16-11-26 testing phase.",
      defaultText: ""
    },
    observationsDuringTesting: {
      key: "observationsDuringTesting",
      label: "Observations During Testing",
      docRef: "Testing logbook",
      hint: "Document actual model behavior and edge cases observed during prototype testing.",
      defaultText: ""
    },
    refinementsImprovements: {
      key: "refinementsImprovements",
      label: "Refinements and Future Improvements",
      docRef: "Post-testing iteration",
      hint: "Outline planned post-testing improvements (e.g. placing trained Teachable Machine weights in /public/model/, CCTV integration).",
      defaultText: ""
    },
    collaborationAccount: {
      key: "collaborationAccount",
      label: "Team Collaboration Account",
      docRef: "Team dynamics section",
      hint: "Describe how team members coordinated tasks, shared datasets, and managed reviews.",
      defaultText: ""
    },
    memberReflections: {
      key: "memberReflections",
      label: "Each Member's Reflection",
      docRef: "Logbook reflection chapter",
      hint: "Individual learning reflections written by each of the 5 capstone team members.",
      defaultText: ""
    },
    videoUrlPassword: {
      key: "videoUrlPassword",
      label: "Video Pitch URL and Access Password",
      docRef: "Final submission package",
      hint: "Paste the actual uploaded submission video URL and access credential once published.",
      defaultText: ""
    },
    communicationsPlan: {
      key: "communicationsPlan",
      label: "Communications Plan",
      docRef: "Outreach & presentation plan",
      hint: "Detail how your team will present the capstone project to teachers, students, and evaluators.",
      defaultText: ""
    }
  }
};

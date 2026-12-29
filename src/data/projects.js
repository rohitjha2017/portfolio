// Central project data source. Each entry powers both the project card
// on the homepage and the corresponding /projects/:slug detail page.
export const PROJECTS = [
  {
    slug: 'anti-poaching-surveillance',
    title: 'AI-Powered Anti-Poaching Surveillance System',
    tagline:
      'An intelligent wildlife surveillance system combining AI and IoT to detect potential poachers in remote forest environments.',
    tags: ['Computer Vision', 'IoT', 'ESP32', 'LoRa', 'Embedded Systems'],
    grant: '₹35,000 grant received',
    year: '2025',
    features: [
      'Thermal detection for low-visibility, night-time monitoring',
      'PIR sensing to trigger capture only on real motion events',
      'Computer vision pipeline for human vs. animal classification',
      'IR camera module for continuous low-power imaging',
      'ESP32 microcontroller as the edge compute and radio node',
      'LoRa communication for long-range, low-bandwidth alerts',
      'Offline-first architecture that keeps working without connectivity',
      'Delayed GSM synchronization once a signal window is available',
      'Human-in-the-loop verification to cut down false alarms',
      'Low-power architecture designed for multi-week deployments',
    ],
    problem:
      'Forest patrol teams cover vast, low-connectivity terrain with too few eyes and no early-warning system. By the time a poaching attempt is noticed, the intruders are often already gone, and existing camera-trap systems generate too many false positives from animal movement to be useful in real time.',
    solution:
      'The system pairs a thermal and PIR sensor array with an on-device computer vision model that distinguishes human silhouettes from wildlife before anything is transmitted. Confirmed detections are queued locally and pushed over LoRa to a base station; if LoRa range is exceeded, the node falls back to a delayed GSM burst the next time it has signal. A lightweight human-verification step on the receiving end filters remaining edge cases before rangers are alerted, keeping the signal-to-noise ratio high enough to actually act on.',
    techStack: [
      'ESP32',
      'OpenCV',
      'Python',
      'LoRa (SX1278)',
      'GSM Module',
      'PIR & Thermal Sensors',
      'C++ (firmware)',
    ],
    challenges: [
      'Balancing detection sensitivity against false positives from animals and foliage movement',
      'Keeping the whole node within a strict power budget for weeks of unattended operation',
      'Designing an offline-first data pipeline that never loses an event during connectivity gaps',
    ],
    results: [
      'Working field-tested prototype validated across multiple detection scenarios',
      'Secured a ₹35,000 grant to fund sensor hardware and field trials',
      'Reduced false-positive alerts significantly versus a baseline PIR-only trigger',
    ],
    future: [
      'On-device model quantization to cut inference latency further',
      'Solar charging circuit for indefinite unattended deployment',
      'Mesh networking across multiple nodes for wider forest coverage',
    ],
    github: 'https://github.com/git-rohan7/Anti-Poaching-Device',
    demo: null,
  },
  {
    slug: 'solar-panel-cleaning-robot',
    title: 'Solar Panel Cleaning Robot',
    tagline:
      'An autonomous robotic system designed to clean solar panels efficiently while reducing water usage and maintenance effort.',
    tags: ['Robotics', 'Control Systems', 'Arduino', 'Motor Control'],
    grant: 'Research paper under publication',
    year: '2025',
    features: [
      'Sensor fusion across encoders and limit switches for reliable positioning',
      'Closed-loop control for consistent cleaning-pass coverage',
      'Obstacle detection to stop safely at panel edges and frame joints',
      'Brush mechanism tuned for dry, low-water debris removal',
      'Steel rail guidance for stable, repeatable linear travel',
      'Dual-motor control via high-current H-bridge drivers',
      'Arduino Mega as the central controller',
      'Battery-powered operation for untethered rooftop use',
    ],
    problem:
      'Manual solar panel cleaning is labor-intensive, water-hungry, and difficult to schedule frequently enough to prevent efficiency losses from dust accumulation, especially at scale across large installations.',
    solution:
      'A rail-guided robot rides along the panel array on a steel track, using a closed-loop control system to manage a consistent cleaning pass while a brush mechanism removes dust with minimal water. Sensor fusion from encoders and edge-detection sensors keeps the robot correctly positioned and prevents it from cleaning past panel boundaries, while motor control is handled through BTS7960 drivers driven by an Arduino Mega.',
    techStack: [
      'Arduino Mega',
      'BTS7960 Motor Drivers',
      'DC Geared Motors',
      'Limit Switches',
      'C++ (Arduino)',
    ],
    challenges: [
      'Achieving consistent brush pressure across an uneven panel surface',
      'Tuning closed-loop control for smooth acceleration and deceleration at rail ends',
      'Minimizing water usage without compromising cleaning quality',
    ],
    results: [
      'Functional prototype completing full-length cleaning passes autonomously',
      'Meaningfully reduced water usage compared to manual cleaning',
      'Findings compiled into a research paper currently under publication',
    ],
    future: [
      'Add scheduling logic tied to a dust-accumulation sensor',
      'Extend rail system to support multi-row panel arrays',
      'Explore a fully water-free brush and air-jet cleaning variant',
    ],
    github: 'https://github.com/rohitjha2017/solar-panel-cleaning-robot',
    demo: null,
  },
  // {
  //   slug: 'ai-student-persona-platform',
  //   title: 'AI Student Persona & Early Intervention Platform',
  //   tagline:
  //     'A web platform that generates student personas using academic, behavioral, and socioeconomic data to help teachers identify at-risk students early.',
  //   tags: ['Full-Stack', 'AI', 'Explainable AI', 'Education'],
  //   grant: null,
  //   year: '2024',
  //   features: [
  //     'Role-based login for administrators, teachers, and staff',
  //     'Teacher dashboard summarizing class-wide and individual risk signals',
  //     'AI-generated recommendations for early intervention strategies',
  //     'Student analytics combining academic, behavioral, and socioeconomic data',
  //     'Chatbot support for quick, in-context guidance',
  //     'Explainable AI outputs so teachers understand why a student was flagged',
  //   ],
  //   problem:
  //     'Teachers often notice a student struggling only after grades have already slipped, by which point intervention is harder and less effective. Relevant signals — attendance, participation, and background context — usually exist but are scattered across systems and never combined into a single, actionable view.',
  //   solution:
  //     'The platform unifies academic, behavioral, and socioeconomic data into a single student persona, then uses an explainable AI layer to highlight early risk indicators with the reasoning behind each flag, not just a black-box score. Teachers get a dashboard of at-risk students ranked by confidence, along with concrete, AI-suggested intervention steps, and a chatbot to answer follow-up questions without digging through raw data.',
  //   techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Python (ML service)', 'REST APIs'],
  //   challenges: [
  //     'Designing a persona model that stays meaningful across very different student profiles',
  //     'Making AI recommendations explainable enough for teachers to trust and act on',
  //     'Handling sensitive student data responsibly across role-based access levels',
  //   ],
  //   results: [
  //     'End-to-end working prototype covering login, dashboard, and recommendation flow',
  //     'Positive feedback from early demos with education-focused reviewers',
  //     'A reusable explainable-AI layer that can generalize beyond the education domain',
  //   ],
  //   future: [
  //     'Pilot with a real classroom dataset under proper data-privacy agreements',
  //     'Add longitudinal tracking to show intervention impact over a full term',
  //     'Expand the chatbot into a full conversational assistant for teachers',
  //   ],
  //   github: 'https://github.com/rohitjha/ai-student-persona-platform',
  //   demo: null,
  // },
  {
  slug: 'kavach',
  title: 'KAVACH — AI-Powered Police Intelligence & Management System',
  tagline:
    'An AI-powered police management platform designed to streamline criminal investigations, analyze crime patterns, manage cases, and support data-driven policing.',
  tags: ['Full-Stack', 'AI/ML', 'Geospatial Analytics', 'Public Safety'],
  grant: null,
  year: '2026',
  features: [
    'Centralized dashboard for monitoring incidents, active cases, and priority alerts',
    'Incident registration, FIR management, and digital criminal records',
    'Case management with investigation timelines, evidence tracking, and officer assignments',
    'Interactive geospatial crime mapping with hotspot visualization and area-wise crime analysis',
    'AI-powered crime pattern detection and identification of potential relationships between cases',
    'Officer management with duty allocation, deployment tracking, and patrol coverage',
    'Crime analytics with temporal trends, severity distribution, and jurisdiction-based filtering',
    'Role-based access control with secure authentication and activity audit logs',
    'Integrated mapping of police stations, CCTV locations, and patrol coverage',
  ],
  problem:
    'Traditional police management systems often rely on fragmented databases, manual documentation, and disconnected investigation workflows. This makes it difficult for officers to identify relationships between criminal cases, monitor crime patterns, coordinate resources, and access relevant information efficiently. The absence of centralized intelligence tools can further delay investigations and limit proactive policing.',
  solution:
    'KAVACH brings incident reporting, case management, criminal records, officer administration, and crime intelligence into a unified digital platform. An interactive geospatial intelligence layer visualizes crime hotspots, jurisdiction-specific patterns, and patrol coverage. The planned AI and machine learning layer will analyze historical crime data, identify recurring patterns, and surface potential connections between cases. The system follows a human-in-the-loop approach, ensuring that AI-generated insights support investigative decisions rather than replace officer judgment.',
  techStack: [
    'React',
    'Vite',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Python',
    'Scikit-learn',
    'FastAPI',
    'Leaflet',
    'React Leaflet',
    'Socket.IO',
    'REST APIs',
  ],
  challenges: [
    'Designing a scalable architecture for interconnected criminal records, incidents, and investigations',
    'Obtaining reliable and legally accessible crime datasets for machine learning models',
    'Developing accurate geospatial crime analysis without introducing misleading risk assessments',
    'Identifying meaningful relationships between cases while minimizing false correlations',
    'Protecting sensitive criminal and investigative data through secure authentication and access control',
    'Ensuring AI-generated intelligence remains explainable, accountable, and free from discriminatory profiling',
  ],
  results: [
    'Developed a centralized frontend prototype with a modular police operations dashboard',
    'Established dedicated interfaces for incident management, case management, crime mapping, analytics, and officer administration',
    'Designed an interactive crime intelligence interface focused on Kolkata and its police jurisdictions',
    'Established a foundation for integrating backend services, geospatial analytics, and machine learning models',
  ],
  future: [
    'Integrate machine learning models trained on legally accessible and anonymized historical crime data',
    'Implement intelligent case relationship detection and criminal network visualization',
    'Develop an AI-powered investigative assistant grounded in authorized case records',
    'Integrate real-time officer deployment tracking and patrol coverage monitoring',
    'Implement secure digital evidence management with chain-of-custody tracking',
    'Develop explainable crime trend forecasting with uncertainty and bias monitoring',
    'Conduct controlled pilot testing with authorized law enforcement stakeholders',
  ],
  github: 'https://github.com/rohitjha2017/kavach',
  demo: null,
},
];

export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);

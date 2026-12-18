// ───────────────────────────────────────────────────────────────
// Everything about you, except projects, is in this one file.
// Change the text between the quotes, then save.
// A value of null shows a dashed "to add" box on the page.
// ───────────────────────────────────────────────────────────────

export const profile = {
  name: 'Md Istiauk Hossain Rifat',
  headline: 'Building Smarter Systems\nConnecting Tomorrow',
  identity: ['MEng student, Electrical and Computer Engineering', 'University of Calgary'],
  email: 'mdistiaukhossain.rif@ucalgary.ca',
  location: 'Calgary, Alberta, Canada',
  // The CV PDF lives in /public. Replace cv.pdf to update it.
  cvFile: 'cv.pdf',
  // icon names are matched in components/Contact.jsx
  links: [
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/istiauk-hossain-rifat-466a72241/' },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/Istiauk' },
    { icon: 'scholar', label: 'Google Scholar', href: 'https://scholar.google.ca/citations?user=17TB-c0AAAAJ&hl=en' },
    { icon: 'researchgate', label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Md-Istiauk-Rifat' },
  ],
}

export const about = {
  lead: 'From breadboards in Dhaka to the power grid in Calgary: same curiosity, bigger systems.',
  paragraphs: [
    'My path to engineering went through an air force academy. As weekly course leader for my cadet course, I learned to plan under pressure, give clear instructions and own the result. I still work that way.',
    'At BRAC University I studied electronics and led two project teams, including the final-year project that became my first research paper. In 2026 I moved to Calgary to study power systems, the field closest to what keeps a city running.',
    'When I design, I start with how a system can fail: a line trips, a sensor drifts, a load doubles. I simulate before I build, measure after I build, and write down what did not work. That habit shapes every project on this page.',
  ],
  now: [
    { label: 'Studying', text: 'Winter 2027: Power Electronics for Renewable Energy, Applied Machine Learning, and Industrial and Commercial Power Systems.' },
    { label: 'Latest project', text: 'PMU-based fault localization on the IEEE 118-bus system.', project: 'fault' },
    { label: 'Planning next', text: 'Design and automation of a 138/25 kV substation with battery storage.' },
  ],
}

export const education = [
  {
    when: 'Fall 2026 to present',
    title: 'Master of Engineering, Electrical and Computer Engineering',
    place: 'University of Calgary, Canada',
    listTitle: 'Coursework completed',
    list: ['Applied Optimization for Sustainable Design', 'Sustainable Engineering'],
  },
  {
    when: 'Graduated June 2025',
    title: 'Bachelor of Science, Electrical and Electronic Engineering',
    place: 'BRAC University, Dhaka, Bangladesh',
    text: 'Specialization in electronics.\nFYDP: Energy Monitoring System for Textile Industry Using NILM',
    listTitle: 'Relevant coursework',
    list: ['Electrical Circuits', 'Electronic Devices', 'Energy Conversion', 'Power Systems', 'Control Systems', 'Signals and Systems', 'Embedded Systems', 'Electronic System Design', 'Machine Learning', 'VLSI Design', 'Electrical Service Design'],
  },
]

// icon names are matched in components/Skills.jsx
// usedIn lists project ids from projects.js
// wide: true makes a group two columns wide
export const skills = [
  { icon: 'power', title: 'Electrical and Power Systems', items: ['Load calculation', 'Transmission-line analysis', 'Fault analysis', 'Power measurement', 'Energy monitoring'], usedIn: ['fault', 'lines', 'classrooms'] },
  { icon: 'board', title: 'Electronics and Electrical Design', items: ['Electrical layouts', 'Cable schedules', 'Schematic capture', 'PCB layout', 'RTL and CMOS design'], usedIn: ['classrooms', 'satellite', 'clock'] },
  { icon: 'chip', title: 'Embedded Systems and IoT', items: ['Arduino', 'ESP32 and ESP8266', 'STM32', 'ATmega32', 'Raspberry Pi', 'Sensor integration', 'Blynk'], usedIn: ['nilm', 'satellite', 'evm'] },
  { icon: 'radio', title: 'Communication and Networking', items: ['UART', 'I²C', 'SPI', 'Modbus', 'LoRa telemetry'], usedIn: ['satellite', 'nilm'] },
  { icon: 'code', title: 'Programming and Software', items: ['Python', 'C', 'MATLAB', 'Verilog HDL', 'FastAPI', 'Git and GitHub'], usedIn: ['fault', 'evm', 'clock'] },
  { icon: 'brain', title: 'Artificial Intelligence and Machine Learning', items: ['Neural networks', 'Linear and logistic regression', 'Clustering', 'Time-series analysis', 'Feature engineering', 'PyTorch', 'Keras', 'scikit-learn'], usedIn: ['nilm', 'fault', 'wind'] },
  { icon: 'compass', wide: true, title: 'Engineering Simulation and Design Tools', items: ['AutoCAD', 'Altium Designer', 'MATLAB and Simulink', 'PLECS', 'Proteus', 'PSpice', 'Cadence Virtuoso', 'CodeVisionAVR', 'pandapower'], usedIn: ['classrooms', 'satellite', 'clock', 'fault', 'nilm', 'evm'] },
]

export const experience = [
  {
    when: 'January to July 2022',
    title: 'Officer Cadet, 85th BAFA Course',
    place: 'Bangladesh Air Force Academy, Jashore',
    points: [
      'Served as weekly course leader for 71 cadets: assigned tasks, ran drills and reported to senior officers every day.',
      'Trained for ten weeks with Army and Navy cadets at the Bangladesh Military Academy.',
      'Gained a first introduction to aircraft systems, including the PT-6 engine and the Grob G 120TP trainer.',
    ],
  },
]

// image: put a photo in /public/img and write 'img/your-photo.jpg'
export const interests = [
  { icon: 'plane', title: 'Travelling', text: 'In Bangladesh I have travelled to Cox’s Bazar, Chittagong, Rangamati, Bandarban and Sylhet. In Canada I have visited Lake Louise in Banff National Park and Kananaskis.', image: null, photoHint: 'Your travel photo' },
  { icon: 'trophy', title: 'Sports', text: 'I play football, cricket and badminton.', image: null, photoHint: 'Your sports photo' },
  { icon: 'film', title: 'Movies', text: 'Some favourites: The Shawshank Redemption, The Prestige, The Dark Knight, Inglourious Basterds and 3 Idiots.', image: null, photoHint: 'Your own photo' },
]

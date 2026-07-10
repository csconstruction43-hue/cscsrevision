export const questionsDB = {
  'green-card': {
    title: 'CSCS Green Card (Operatives) Mock Test',
    duration: 2700,
    questions: [
      {
        id: 1,
        text: "What does PPE stand for?",
        options: ["Personal Protective Equipment", "Public Protection Equipment", "Personal Property Equipment", "Professional Protection Equipment"],
        correctAnswer: "Personal Protective Equipment",
        explanation: "PPE stands for Personal Protective Equipment. This includes hard hats, safety boots, high-visibility clothing, gloves, and eye protection."
      },
      {
        id: 2,
        text: "What colour band does a CO2 fire extinguisher have?",
        options: ["Red", "Blue", "Black", "Yellow"],
        correctAnswer: "Black",
        explanation: "CO2 fire extinguishers have a black colour band. They are used for electrical fires."
      },
      {
        id: 3,
        text: "When should you wear your hard hat on site?",
        options: ["Only when working at height", "Only when the supervisor is watching", "At all times on site", "Only in designated areas"],
        correctAnswer: "At all times on site",
        explanation: "Hard hats must be worn at all times on a construction site."
      }
    ]
  },
  
  'black-card': {
    title: 'CSCS Black Card (Managers) Mock Test',
    duration: 2700,
    questions: [
      {
        id: 1,
        text: "What is the main purpose of CDM Regulations 2015?",
        options: ["To reduce paperwork", "To improve health and safety", "To reduce costs", "To speed up projects"],
        correctAnswer: "To improve health and safety",
        explanation: "CDM Regulations aim to improve health and safety in construction."
      },
      {
        id: 2,
        text: "What is a Principal Designer responsible for?",
        options: ["Managing construction", "Pre-construction phase", "Supervising workers", "First aid"],
        correctAnswer: "Pre-construction phase",
        explanation: "Principal Designer manages pre-construction health and safety."
      }
    ]
  },

  'skilled-worker': {
    title: 'CSCS Skilled Worker Mock Test',
    duration: 2700,
    questions: [
      {
        id: 1,
        text: "What is the correct ladder angle?",
        options: ["90°", "75°", "60°", "45°"],
        correctAnswer: "75°",
        explanation: "Ladders should be at 75° (1:4 ratio) for safety."
      }
    ]
  },

  'supervisor': {
    title: 'CSCS Supervisor Mock Test',
    duration: 2700,
    questions: [
      {
        id: 1,
        text: "A supervisor's primary duty under HSWA is:",
        options: ["Check CSCS cards", "Take reasonable care", "Complete paperwork", "Report to HSE"],
        correctAnswer: "Take reasonable care",
        explanation: "Section 7 of HSWA requires taking reasonable care of self and others."
      }
    ]
  },

  'manager': {
    title: 'CSCS Managers Mock Test',
    duration: 2700,
    questions: [
      {
        id: 1,
        text: "A risk assessment must be:",
        options: ["Written down", "Suitable and sufficient", "Approved by HSE", "Reviewed annually"],
        correctAnswer: "Suitable and sufficient",
        explanation: "Risk assessments must be 'suitable and sufficient' under Management Regulations."
      }
    ]
  }
}

export const topics = [
  { id: 'green-card', name: 'Green Card (Labourer)', path: '/cscs-green-card-mock-test', icon: '🟢' },
  { id: 'black-card', name: 'Black Card (Manager)', path: '/cscs-black-card-mock-test', icon: '⚫' },
  { id: 'skilled-worker', name: 'Skilled Worker', path: '/cscs-skilled-worker-test', icon: '🔵' },
  { id: 'supervisor', name: 'Supervisor', path: '/cscs-supervisor-test', icon: '👔' },
  { id: 'manager', name: 'Managers & Professionals', path: '/cscs-managers-and-professionals-test', icon: '💼' },
]

export const getQuestions = (topicId) => {
  return questionsDB[topicId] || questionsDB['green-card']
}
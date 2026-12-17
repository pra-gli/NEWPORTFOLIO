/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 * Owner: PRAKASH ROKAYA
 * Verified profiles, current undergraduate education, technical skills,
 * and genuine public GitHub repositories from https://github.com/pra-gli.
 * ============================================================================
 */

export const portfolioData = {
  personal: {
    name: 'PRAKASH ROKAYA',
    initials: 'PR',
    title: 'Aspiring Data Scientist | Python Developer | Machine Learning Enthusiast',
    studentLabel: 'Information Technology Student',
    location: 'Nepal',
    heroHeading: 'Turning Curiosity Into Intelligent Solutions.',
    heroDescription:
      'An aspiring Data Scientist passionate about Python, Machine Learning, and exploring how data can solve real-world problems.',
    profileImage: '/profile-cutout.png',
    // To link a real CV PDF: place `resume.pdf` in `public/resume.pdf` and set this to '/resume.pdf'
    cvUrl: '',
    email: 'prakashrokaya2022@gmail.com',
    linkedin: 'https://www.linkedin.com/in/prakashrokaya/',
    github: 'https://github.com/pra-gli',
    interests: [
      'Data Science',
      'Python Programming',
      'Machine Learning',
      'Artificial Intelligence',
      'Data Analytics',
      'Web Development',
    ],
  },

  about: {
    eyebrow: '01 — About Me',
    heading: 'Bridging web foundations with data-driven inquiry.',
    paragraphs: [
      'I am an Information Technology student based in Nepal with a growing focus on Data Science, Machine Learning, and Artificial Intelligence. My journey into technology started with building structured interfaces and server-side logic for the web, which gave me a practical grounding in how software systems are designed and maintained.',
      'Over time, my curiosity shifted toward understanding what happens beneath the interface—how raw datasets can be cleaned, explored, and modeled to uncover meaningful patterns. Today, I spend much of my study time writing Python, experimenting with data analysis libraries, and building intuition around statistical reasoning and machine learning fundamentals.',
      'Alongside my foundation in HTML5, CSS3, Tailwind CSS, PHP, and Python, I value steady, hands-on learning. Whether working through academic coursework or independent exercises, I enjoy breaking down practical problems step by step and turning concepts into working code.',
    ],
    highlights: [
      {
        label: 'Academic Path',
        value: 'Information Technology',
        detail: 'Developing core computing, database, and algorithmic fundamentals.',
      },
      {
        label: 'Primary Direction',
        value: 'Data Science & ML',
        detail: 'Focused on Python workflows, exploratory analysis, and AI concepts.',
      },
      {
        label: 'Technical Base',
        value: 'Web & Python Stack',
        detail: 'HTML5, CSS3, Tailwind CSS, PHP, and Python problem-solving.',
      },
    ],
  },

  education: {
    eyebrow: '02 — Education',
    heading: 'Academic Foundation',
    subtitle: 'Current undergraduate studies in Information Technology.',
    entries: [
      {
        degree: 'Bachelor in Information Technology (BIT)',
        institution: 'Himalayan Whitehouse International College',
        period: '2023 – Present',
        location: 'Nepal',
        status: 'Current Undergraduate Education',
      },
    ],
  },

  skills: {
    eyebrow: '03 — Technical Skills',
    heading: 'An honest snapshot of my toolkit.',
    subtitle:
      'Organized transparently by hands-on familiarity—distinguishing what I have practiced in builds from concepts I am actively studying.',
    stages: [
      {
        id: 'practiced',
        label: 'Practiced',
        description: 'Used consistently across coursework, exercises, and structured builds.',
        accent: 'blue',
      },
      {
        id: 'familiar',
        label: 'Familiar With',
        description: 'Applied in guided notebooks, data exploration, and academic practice.',
        accent: 'indigo',
      },
      {
        id: 'learning',
        label: 'Currently Learning',
        description: 'Actively studying core theory, mathematical intuition, and implementation.',
        accent: 'violet',
      },
    ],
    domains: ['All Domains', 'Programming', 'Frontend', 'Data Science', 'AI / Machine Learning', 'Tools'],
    items: [
      // Programming
      {
        name: 'Python',
        domain: 'Programming',
        stage: 'practiced',
        note: 'Core language for scripting, logic, and data workflows',
      },
      {
        name: 'PHP',
        domain: 'Programming',
        stage: 'practiced',
        note: 'Server-side scripting and web backend fundamentals',
      },

      // Frontend
      {
        name: 'HTML5',
        domain: 'Frontend',
        stage: 'practiced',
        note: 'Semantic document structure and accessible markup',
      },
      {
        name: 'CSS3',
        domain: 'Frontend',
        stage: 'practiced',
        note: 'Responsive layouts, Flexbox, Grid, and styling',
      },
      {
        name: 'Tailwind CSS',
        domain: 'Frontend',
        stage: 'practiced',
        note: 'Utility-first UI styling and clean design systems',
      },

      // Data Science
      {
        name: 'Python for Data Analysis',
        domain: 'Data Science',
        stage: 'familiar',
        note: 'Cleaning, transforming, and summarizing tabular datasets',
      },
      {
        name: 'NumPy',
        domain: 'Data Science',
        stage: 'familiar',
        note: 'Numerical arrays, vectorized operations, and linear algebra basics',
      },
      {
        name: 'Pandas',
        domain: 'Data Science',
        stage: 'familiar',
        note: 'DataFrames, filtering, grouping, and exploratory inspection',
      },
      {
        name: 'Data Visualization',
        domain: 'Data Science',
        stage: 'familiar',
        note: 'Communicating distributions, trends, and comparisons clearly',
      },

      // AI / Machine Learning
      {
        name: 'Machine Learning Fundamentals',
        domain: 'AI / Machine Learning',
        stage: 'learning',
        note: 'Supervised vs. unsupervised paradigms, features, and evaluation',
      },
      {
        name: 'Artificial Intelligence Fundamentals',
        domain: 'AI / Machine Learning',
        stage: 'learning',
        note: 'Search, problem formulation, and intelligent system concepts',
      },
      {
        name: 'Statistical Analysis',
        domain: 'AI / Machine Learning',
        stage: 'learning',
        note: 'Descriptive statistics, probability, and hypothesis reasoning',
      },

      // Tools
      {
        name: 'VS Code',
        domain: 'Tools',
        stage: 'practiced',
        note: 'Primary code editor for Python and web development',
      },
      {
        name: 'Git & GitHub',
        domain: 'Tools',
        stage: 'practiced',
        note: 'Version control, branching basics, and repository hosting',
      },
      {
        name: 'Jupyter Notebook',
        domain: 'Tools',
        stage: 'familiar',
        note: 'Interactive code cells, markdown notes, and visual exploration',
      },
      {
        name: 'Google Colab',
        domain: 'Tools',
        stage: 'familiar',
        note: 'Cloud-hosted Python notebooks for data and ML experiments',
      },
    ],
  },

  projects: {
    eyebrow: '04 — Projects',
    heading: 'Selected GitHub Projects',
    subtitle:
      'Genuine repositories from my public GitHub profile spanning systems programming, IoT hardware automation, and frontend web development.',
    categories: ['All Projects', 'AI & Machine Learning', 'C++ & Systems', 'IoT & Hardware', 'Web Development'],
    items: [
      {
        id: 'flood-detection-system',
        title: 'Flood Detection System',
        category: 'AI & Machine Learning',
        description:
          'A flood detection and monitoring system designed to analyze hydrological data, predict flood risks, and support early warning and monitoring.',
        technologies: ['Python', 'FastAPI', 'scikit-learn', 'Pandas', 'SQLAlchemy', 'HTML5', 'CSS3', 'JavaScript'],
        githubUrl: 'https://github.com/pra-gli/FLOODDETECTINGSYSTEM',
        demoUrl: '',
        visualType: 'flood',
      },
      {
        id: 'ordering-management-system',
        title: 'Ordering Management System',
        category: 'Web Development',
        description:
          'Web-based Ordering Management System project repository (currently private or unavailable for public inspection on GitHub).',
        technologies: ['Web Development'],
        githubUrl: 'https://github.com/pra-gli/Ordering-Management-System',
        demoUrl: '',
        visualType: 'ordering',
      },
      {
        id: 'voting-management-system',
        title: 'Voting Management System',
        category: 'C++ & Systems',
        description:
          'A console-based Voting Management System developed in C++ using file handling to securely store and manage voter and election records, accompanied by project documentation.',
        technologies: ['C++', 'File Handling', 'Console Application'],
        githubUrl: 'https://github.com/pra-gli/Voting-Management-System1',
        demoUrl: '',
        visualType: 'systems',
      },
      {
        id: 'smart-soil-irrigation-system',
        title: 'Smart Soil Irrigation System',
        category: 'IoT & Hardware',
        description:
          'Automated irrigation controller built with Arduino Uno, a soil moisture sensor, and a relay-controlled water pump to monitor moisture levels and trigger watering.',
        technologies: ['C++', 'Arduino Uno', 'Soil Moisture Sensor', 'Relay Control'],
        githubUrl: 'https://github.com/pra-gli/smart-soil-irrigation-system1',
        demoUrl: '',
        visualType: 'iot',
      },
      {
        id: 'basic-todo-app',
        title: 'Basic To-Do App',
        category: 'Web Development',
        description:
          'A lightweight browser-based task management application built with semantic HTML, embedded CSS styling, and interactive JavaScript DOM manipulation.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        githubUrl: 'https://github.com/pra-gli/basic-todo-app',
        demoUrl: '',
        visualType: 'todo',
      },
      {
        id: 'sister-birthdays',
        title: 'Interactive Celebration Web Experience',
        category: 'Web Development',
        description:
          'A custom multi-asset frontend web page combining HTML structure, styled visual layouts, audio playback, and interactive JavaScript effects.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        githubUrl: 'https://github.com/pra-gli/sister-birthdays',
        demoUrl: '',
        visualType: 'interactive',
      },
      {
        id: 'form-html-beginning',
        title: 'Structured HTML & CSS Form',
        category: 'Web Development',
        description:
          'A clean frontend form interface crafted with semantic HTML form controls and custom CSS styling for structured user input and visual clarity.',
        technologies: ['HTML5', 'CSS3'],
        githubUrl: 'https://github.com/pra-gli/Formhtmlbegining',
        demoUrl: '',
        visualType: 'form',
      },
    ],
  },

  journey: {
    eyebrow: '05 — Experience & Learning Journey',
    heading: 'How I learn, build, and grow.',
    subtitle:
      'Focused on deliberate practice—translating academic concepts and self-study into concrete technical fluency without overstating titles.',
    milestones: [
      {
        index: '01',
        tag: 'Academic Foundation',
        title: 'Academic Projects from College',
        description:
          'Applying classroom theory to structured lab assignments, database exercises, and web-based coursework—learning how to read specifications, debug systematically, and collaborate cleanly.',
        focusTags: ['Coursework', 'Database Logic', 'Structured Code'],
      },
      {
        index: '02',
        tag: 'Hands-On Building',
        title: 'Independent Technical Projects',
        description:
          'Designing small, self-contained builds using HTML5, CSS3, Tailwind CSS, PHP, and Python to reinforce fundamentals and practice turning rough ideas into usable interfaces and scripts.',
        focusTags: ['Python Scripts', 'PHP & Web UI', 'Git Workflows'],
      },
      {
        index: '03',
        tag: 'Continuous Study',
        title: 'Self-Learning & Skill Development',
        description:
          'Following documentation, technical reading, and structured coding exercises outside the syllabus to sharpen problem-solving habits and write cleaner, more maintainable code.',
        focusTags: ['Documentation', 'Code Craft', 'Problem Solving'],
      },
      {
        index: '04',
        tag: 'Primary Direction',
        title: 'Exploration of Python, Data Science & ML',
        description:
          'Working inside Jupyter Notebook and Google Colab with NumPy, Pandas, and visualization tools while studying statistical analysis and foundational machine learning concepts.',
        focusTags: ['NumPy & Pandas', 'Statistics', 'ML Fundamentals'],
      },
    ],
  },

  contact: {
    eyebrow: '06 — Contact',
    heading: "Let's connect for opportunities & collaboration.",
    subtitle:
      'Open to internships, academic collaborations, and conversations around Data Science, Python, Machine Learning, and software development.',
    availabilityNote:
      'This portfolio runs 100% client-side with no backend server. Submitting the form validates your message locally and opens your email client via a mailto: link—or lets you copy the formatted message directly.',
  },
};

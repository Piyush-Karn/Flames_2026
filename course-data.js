const courseData = {
    'fullstack': {
        title: 'FULL STACK ARCHITECT',
        subtitle: 'Build complete web applications from scratch. Learn frontend, backend, and how everything connects.',
        duration: '45_DAYS',
        price: '₹1,09,000',
        priceVal: 109000,
        icon: 'layers',
        certTitle: 'FULL STACK ARCHITECT',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNT77LwQer-2iWpbmgGGFRFY8TSCo18GQUVcEV5rDv3sifgBIIXcVkOatT57om4NjmjJkNgAfxk0hFSBBHoGzwDpHkq0Evpy3LGDGcJ4bcoAw_bj3nKMPb2_yucV0yJ2vzRkQDrHvMDDM5ud5KnWGBHlkdQ5Zw6Bl4FPAm7kPUi59HMcXSE2pNOnjcvpwZXnuIeTO9Lu7kXtUBOWhJxEWzUat2cYMgCkSE1E5pxeXvK2NBbHaFSDxRdz2FlskfPpoeUGZzM7i8cFM',
        valueProps: [
            { icon: 'dynamic_form', title: 'Production Reality', text: 'No "Hello World" tutorials. We architect systems that handle 10k concurrent requests on day one.' },
            { icon: 'terminal', title: 'Kinetic Tooling', text: 'Master the Obsidian Pulse workflow—using bleeding-edge stacks including Rust, Edge Runtime, and Vector DBs.' },
            { icon: 'security', title: 'Architectural Authority', text: 'Move beyond coding. Learn system design, security protocols, and infrastructure as code (IaC).' }
        ],
        phases: [
            { id: '01', title: 'Core Architecture', weeks: 'WEEKS_01-02', text: 'Establish the obsidian foundation. Master domain-driven design and state orchestration.', points: ['Scalable Domain-Driven Design', 'Obsidian State Management', 'Database Modeling for Scale'] },
            { id: '02', title: 'Kinetic UI & Fluid Systems', weeks: 'WEEKS_03-04', text: 'Engineering cinematic interfaces that breathe. Real-time streaming and micro-frontend orchestration.', points: ['Cinematic UI Frameworks', 'Real-time Data Streaming', 'Micro-frontend Orchestration'] },
            { id: '03', title: 'Performance Engineering', weeks: 'WEEK_05', text: 'Squeezing every millisecond. Global edge strategies and bulletproof deployment pipelines.', points: ['Edge Deployment Strategy', 'Global Latency Optimization', 'Advanced CI/CD Pipelines'] }
        ],
        finalObjective: { week: 'WEEK_06', title: 'THE ARCHITECT CHALLENGE', text: 'Deploy a fully-realized, globally-distributed obsidian system. Survival depends on your architecture\'s resilience under artificial stress tests.' }
    },
    'frontend': {
        title: 'FRONTEND ELITE',
        subtitle: 'Create modern, responsive user interfaces. Design fast, clean, and interactive web experiences.',
        duration: '30_DAYS',
        price: '₹84,000',
        priceVal: 84000,
        icon: 'web',
        certTitle: 'FRONTEND ELITE',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNT77LwQer-2iWpbmgGGFRFY8TSCo18GQUVcEV5rDv3sifgBIIXcVkOatT57om4NjmjJkNgAfxk0hFSBBHoGzwDpHkq0Evpy3LGDGcJ4bcoAw_bj3nKMPb2_yucV0yJ2vzRkQDrHvMDDM5ud5KnWGBHlkdQ5Zw6Bl4FPAm7kPUi59HMcXSE2pNOnjcvpwZXnuIeTO9Lu7kXtUBOWhJxEWzUat2cYMgCkSE1E5pxeXvK2NBbHaFSDxRdz2FlskfPpoeUGZzM7i8cFM',
        valueProps: [
            { icon: 'palette', title: 'Visual Superiority', text: 'Master the physics of animation and the psychology of color for cinematic web experiences.' },
            { icon: 'vibration', title: 'Fluid Motion', text: 'Learn GSAP, Framer Motion, and Lenis for buttery-smooth horizontal scrolls and 3D transitions.' },
            { icon: 'speed', title: 'Precision Perf', text: 'Optimize LCP and CLS to perfection. Ensure 60fps interaction on even the most complex layouts.' }
        ],
        phases: [
            { id: '01', title: 'Visual Foundations', weeks: 'WEEK_01', text: 'Establishing the design tokens. Master advanced CSS, layout algorithms, and grid orchestration.', points: ['Advanced CSS Grid & Flexbox', 'Design Tokens & Systems', 'Typography Science'] },
            { id: '02', title: 'Interactive Mastery', weeks: 'WEEKS_02-03', text: 'Bringing static designs to life. Master scroll-triggered animations and state-driven motion.', points: ['GSAP ScrollTrigger', 'State-Driven Animations', 'Motion Physics'] },
            { id: '03', title: 'Cinematic Optimization', weeks: 'WEEK_04', text: 'Polishing for the elite. Master asset preloading, image optimization, and glassmorphism.', points: ['Hardware Acceleration (GPU)', 'Asset Pipeline Optimization', 'Advanced Glassmorphism'] }
        ],
        finalObjective: { week: 'WEEK_04', title: 'THE MASTERPIECE DEPLOY', text: 'Deploy a pixel-perfect, high-fidelity portfolio piece that would win an Awwwards Site of the Day nomination.' }
    },
    'ai-automation': {
        title: 'AI & AUTOMATION AGENT',
        subtitle: 'Build smart tools using Python and AI. Create chatbots, automation scripts, and real-world projects.',
        duration: '40_DAYS',
        price: '₹1,25,000',
        priceVal: 125000,
        icon: 'psychology',
        certTitle: 'AI & AUTOMATION AGENT',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNT77LwQer-2iWpbmgGGFRFY8TSCo18GQUVcEV5rDv3sifgBIIXcVkOatT57om4NjmjJkNgAfxk0hFSBBHoGzwDpHkq0Evpy3LGDGcJ4bcoAw_bj3nKMPb2_yucV0yJ2vzRkQDrHvMDDM5ud5KnWGBHlkdQ5Zw6Bl4FPAm7kPUi59HMcXSE2pNOnjcvpwZXnuIeTO9Lu7kXtUBOWhJxEWzUat2cYMgCkSE1E5pxeXvK2NBbHaFSDxRdz2FlskfPpoeUGZzM7i8cFM',
        valueProps: [
            { icon: 'psychology', title: 'LLM Mastery', text: 'Beyond ChatGPT. Learn how to prompt, fine-tune, and orchestrate multiple models for complex tasks.' },
            { icon: 'bolt', title: 'Flow Automation', text: 'Build autonomous swarms and business workflows that run 24/7 without intervention.' },
            { icon: 'code', title: 'Python Prowess', text: 'Master the "Hacker\'s Language" for data manipulation, web scraping, and AI integration.' }
        ],
        phases: [
            { id: '01', title: 'Neural Foundations', weeks: 'WEEK_01', text: 'Understanding the AI stack. Master Python fundamentals and API orchestration.', points: ['Python for AI Engineers', 'Prompt Engineering Protocols', 'API Integration Basics'] },
            { id: '02', title: 'Agent Orchestration', weeks: 'WEEKS_02-04', text: 'Building autonomous swarms. Master LangChain, AutoGen, and custom agent architectures.', points: ['LangChain Orchestration', 'Autonomous Agent Swarms', 'Context Injection (RAG)'] },
            { id: '03', title: 'Deployment & Scale', weeks: 'WEEK_05', text: 'Taking AI to production. Master vector databases and global edge deployment for LLM apps.', points: ['Vector DB Strategy', 'Edge AI Deployment', 'Cost & Token Optimization'] }
        ],
        finalObjective: { week: 'WEEK_06', title: 'THE AGENT DEPLOYMENT', text: 'Deploy a fully autonomous, multi-agent system that solves a complex real-world business automation problem.' }
    },
    'data-backend': {
        title: 'DATA & BACKEND ENGINEER',
        subtitle: 'Work with APIs, databases, and real systems. Learn how applications handle users, data, and scale.',
        duration: '35_DAYS',
        price: '₹99,000',
        priceVal: 99000,
        icon: 'database',
        certTitle: 'DATA & BACKEND ENGINEER',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNT77LwQer-2iWpbmgGGFRFY8TSCo18GQUVcEV5rDv3sifgBIIXcVkOatT57om4NjmjJkNgAfxk0hFSBBHoGzwDpHkq0Evpy3LGDGcJ4bcoAw_bj3nKMPb2_yucV0yJ2vzRkQDrHvMDDM5ud5KnWGBHlkdQ5Zw6Bl4FPAm7kPUi59HMcXSE2pNOnjcvpwZXnuIeTO9Lu7kXtUBOWhJxEWzUat2cYMgCkSE1E5pxeXvK2NBbHaFSDxRdz2FlskfPpoeUGZzM7i8cFM',
        valueProps: [
            { icon: 'database', title: 'Schema Authority', text: 'Master SQL, NoSQL, and Vector DBs. Design schemas that remain performant at billion-row scales.' },
            { icon: 'hub', title: 'API Architecture', text: 'Build robust, documented, and secure REST and GraphQL APIs using Node.js and Go.' },
            { icon: 'cloud_sync', title: 'System Scalability', text: 'Learn load balancing, caching strategies (Redis), and distributed system patterns.' }
        ],
        phases: [
            { id: '01', title: 'Database Ops', weeks: 'WEEK_01', text: 'Establishing the data layer. Master schema design, indexing, and normalization.', points: ['Advanced SQL Mastery', 'NoSQL Strategy', 'Indexing & Performance'] },
            { id: '02', title: 'API Engineering', weeks: 'WEEKS_02-03', text: 'Building the communication layer. Master authentication, authorization, and rate limiting.', points: ['JWT & OAuth Protocols', 'GraphQL vs REST', 'Middleware Architecture'] },
            { id: '03', title: 'Scale & Resilience', weeks: 'WEEK_04', text: 'Hardening the system. Master Redis caching, Docker orchestration, and monitoring.', points: ['Redis Caching Layer', 'Dockerization Protocols', 'Observability (Logging)'] }
        ],
        finalObjective: { week: 'WEEK_05', title: 'THE SCALABILITY TEST', text: 'Design and deploy a backend architecture capable of handling simulated spike loads of 50k concurrent users.' }
    },
    'python-core': {
        title: 'BUILD WITH PYTHON',
        subtitle: 'From basics to real applications — start coding with Python today.',
        duration: '21_DAYS',
        price: '₹49,000',
        priceVal: 49000,
        icon: 'integration_instructions',
        certTitle: 'PYTHON DEPLOYMENT PROTOCOL',
        heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNT77LwQer-2iWpbmgGGFRFY8TSCo18GQUVcEV5rDv3sifgBIIXcVkOatT57om4NjmjJkNgAfxk0hFSBBHoGzwDpHkq0Evpy3LGDGcJ4bcoAw_bj3nKMPb2_yucV0yJ2vzRkQDrHvMDDM5ud5KnWGBHlkdQ5Zw6Bl4FPAm7kPUi59HMcXSE2pNOnjcvpwZXnuIeTO9Lu7kXtUBOWhJxEWzUat2cYMgCkSE1E5pxeXvK2NBbHaFSDxRdz2FlskfPpoeUGZzM7i8cFM',
        valueProps: [
            { icon: 'integration_instructions', title: 'Syntax Fluency', text: 'Move from "I know some code" to "I can write logic." Master loops, lists, and functions.' },
            { icon: 'automation', title: 'Scripting Power', text: 'Automate boring tasks. Rename files, scrape webs, and build tools that save you hours.' },
            { icon: 'folder_open', title: 'Real Projects', text: 'Stop doing practice problems. Build a calculator, a weather app, and a task automator.' }
        ],
        phases: [
            { id: '01', title: 'Python Basics', weeks: 'WEEK_01', text: 'Establishing the logic. Master variables, conditions, and core data types.', points: ['Variables & Logic Flow', 'Lists & Dictionaries', 'Function Architecture'] },
            { id: '02', title: 'Practical Automation', weeks: 'WEEK_02', text: 'Solving real problems. Master web scraping, file manipulation, and APIs.', points: ['Web Scraping Basics', 'Automating File Systems', 'API Communication'] },
            { id: '03', title: 'Capstone Build', weeks: 'WEEK_03', text: 'Putting it all together. Build a production-ready CLI or simple desktop utility.', points: ['Error Handling (Try/Except)', 'Final Project Build', 'Distribution Protocols'] }
        ],
        finalObjective: { week: 'WEEK_03', title: 'THE EXECUTION CHALLENGE', text: 'Deploy a stand-alone Python script that automates a daily task, complete with professional logging and error handling.' }
    }
};

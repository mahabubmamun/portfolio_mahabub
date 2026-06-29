(function() {
    // ============================================================
    //  DATA — all sections
    // ============================================================

    // ----- EXPERIENCE -----
    const experiences = [
        {
            title: 'ML Engineer Intern',
            org: 'FlyRank',
            period: 'June 2026 – present',
            desc: 'Built, trained, optimized, and deployed machine learning models for predictive analytics.',
            tags: ['Python', 'Scikit-learn', 'Pytorch', 'Tensorflow', 'Git']
        },
        {
            title: 'Mathematics and ICT Instructor',
            org: 'UCC, Uttara',
            period: 'May 2022 – August 2022',
            desc: 'Taught ICT and Mathematics to HSC students, creating lesson materials and simplifying complex concepts.',
            tags: ['Mathematics', 'ICT']
        },
        {
            title: 'ICT Online Teacher',
            org: 'YouTube',
            period: '2023 – Present',
            desc: 'Create ICT educational content for HSC students, simplifying complex topics into easy-to-understand lessons with 11K+ views and 200+ subscribers.',
            tags: ['ICT']
        }
    ];

    // ----- PROJECTS -----
// ----- PROJECTS -----
// const projects = [
//     {
//         title: 'LLM Fine-tuning Studio',
//         subtitle: 'Parameter-efficient adaptation',
//         desc: 'LoRA & QLoRA fine-tuning for domain-specific LLMs. Built with Hugging Face, PyTorch, and Weights & Biases.',
//         tags: ['LLM', 'LoRA', 'PyTorch'],
//         github: 'https://github.com/yourusername/llm-finetuning-studio',
//         live: 'https://llm-finetuning-studio.demo.com'
//     },
//     {
//         title: 'Vision Transformer (ViT)',
//         subtitle: 'Medical image classification',
//         desc: 'Custom ViT for chest X-ray analysis. 94% accuracy, deployed via ONNX and FastAPI.',
//         tags: ['ViT', 'ONNX', 'FastAPI'],
//         github: 'https://github.com/yourusername/vision-transformer-medical',
//         live: 'https://vit-medical.demo.com'
//     },
//     {
//         title: 'Predictive Maintenance AI',
//         subtitle: 'Time-series anomaly detection',
//         desc: 'LSTM-autoencoder for industrial sensors. Real-time alerts with Kafka and Prometheus.',
//         tags: ['LSTM', 'Kafka', 'Grafana'],
//         github: 'https://github.com/yourusername/predictive-maintenance-ai',
//         live: 'https://predictive-maintenance.demo.com'
//     }
// ];

// // Project cards with GitHub and Demo buttons
// renderCards('projectContainer', projects, proj => `
//     <div class="card">
//         <div class="icon-wrap"><i class="fas fa-flask"></i></div>
//         <h3>${proj.title}</h3>
//         <div class="sub">${proj.subtitle}</div>
//         <p>${proj.desc}</p>
//         <div class="tag-group">${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
//         <div class="project-links">
//             <a href="${proj.github}" target="_blank" class="btn-github-link">
//                 <i class="fab fa-github"></i> Code
//             </a>
//             <a href="${proj.live}" target="_blank" class="btn-demo-link">
//                 <i class="fas fa-external-link-alt"></i> Demo
//             </a>
//         </div>
//     </div>
// `);


const projects = [
    {
        title: 'House Price Prediction System',
        subtitle: 'Machine Learning',
        desc: 'A machine learning model that predicts house prices using data preprocessing and feature engineering.',
        tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy'],
        github: 'https://github.com/mahabubmamun/House_Price_Prediction',
        live: '#'
    },
    {
        title: 'Movie Recommendation System',
        subtitle: 'Machine Learning',
        desc: 'An interactive movie recommendation system that provides personalized movie suggestions.',
        tags: ['Python', 'Pandas', 'Scikit-Learn'],
        github: 'https://github.com/mahabubmamun/Movie_Recommendation_System',
        live: '#'
    },
    {
        title: 'Medicine Recommendation System',
        subtitle: 'Machine Learning',
        desc: 'A symptom-based disease prediction system that recommends personalized medicines.',
        tags: ['Python', 'Scikit-Learn', 'FastAPI'],
        github: 'https://github.com/mahabubmamun/Medicine_Recommendation_System',
        live: '#'
    }
];

const projectContainer = document.getElementById('projectContainer');

projectContainer.innerHTML = projects.map(project => `
    <div class="card">
        <div class="icon-wrap">
            <i class="fas fa-flask"></i>
        </div>

        <h3>${project.title}</h3>
        <div class="sub">${project.subtitle}</div>

        <p>${project.desc}</p>

        <div class="tag-group">
            ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>

        <div class="project-links">
            <a href="${project.github}" target="_blank" class="btn-github-link">
                <i class="fab fa-github"></i> Code
            </a>

            // <a href="${project.live}" target="_blank" class="btn-demo-link">
            //     <i class="fas fa-external-link-alt"></i> Demo
            // </a>
        </div>
    </div>
`).join('');

    // ----- EDUCATION -----
    const education = [
        {
            degree: 'B.Sc. in Computer Science and Engineering (AI)',
            school: 'University of Dhaka',
            year: '2022 – 2026',
            desc: 'Focused on machine learning, artificial intelligence, software engineering, and data structures through academic projects and research.',
            tags: ['Machine Learning', 'Artificial Intelligence', 'Software Engineering', 'Data Structures']
        },
        {
            degree: 'HSC in Science',
            school: 'Uttara Government College',
            year: '2018 – 2020',
            desc: 'Completed higher secondary education with a strong foundation in mathematics, physics, chemistry, and information technology.',
            tags: ['Mathematics', 'Physics','Chemistry','ICT']
        }
    ];

    // ----- SKILLS -----
    const skills = [
        { name: 'Python', icon: 'fa-python' },
        { name: 'SQL', icon: 'fa-database' },

        { name: 'Machine Learning', icon: 'fa-brain' },
        { name: 'Deep Learning', icon: 'fa-network-wired' },
        { name: 'Feature Engineering', icon: 'fa-sliders-h' },
        { name: 'Model Evaluation', icon: 'fa-chart-line' },
        { name: 'Statistics', icon: 'fa-square-root-alt' },

        { name: 'Pandas', icon: 'fa-table' },
        { name: 'NumPy', icon: 'fa-calculator' },
        { name: 'Scikit-Learn', icon: 'fa-robot' },
        { name: 'Matplotlib', icon: 'fa-chart-bar' },
        { name: 'Seaborn', icon: 'fa-chart-area' },

        { name: 'FastAPI', icon: 'fa-server' },
        { name: 'HTML', icon: 'fa-html5' },
        { name: 'CSS', icon: 'fa-css3-alt' },
        { name: 'JavaScript', icon: 'fa-js-square' },

        { name: 'Data Analysis', icon: 'fa-chart-pie' },
        { name: 'Data Preprocessing', icon: 'fa-filter' },
        { name: 'EDA', icon: 'fa-search' },

        { name: 'Git', icon: 'fa-git-alt' },
        { name: 'GitHub', icon: 'fa-github' },
        { name: 'Power BI', icon: 'fa-chart-column' },
        { name: 'Excel', icon: 'fa-file-excel' },
        { name: 'VS Code', icon: 'fa-code' },
        { name: 'Kaggle', icon: 'fa-trophy' },
        { name: 'Jupyter Notebook', icon: 'fa-book' }
    ];

    // ----- HONORS & AWARDS -----
    const honors = [
        {
            title: 'Ranked 14th out of 124 Teams',
            issuer: 'DUET AI Hackathon 2026',
            desc: 'Achieved 14th place among 124 teams in a national AI hackathon.'
        },
        {
            title: '2nd Runner-Up',
            issuer: 'BUBT AI Conquest 2025',
            desc: 'Secured 3rd place in an AI competition focused on machine learning and problem-solving.'
        },
        {
            title: 'Ranked 16th out of 162 Teams',
            issuer: 'CUET CSE Fest Datathon 2025',
            desc: 'Finished among the top teams in a national data science and analytics competition.'
        },
        {
            title: 'Best Volunteer Award 2024',
            issuer: 'Dhaka University IT Society (DUITS)',
            desc: 'Recognized for outstanding dedication and contributions as a volunteer.'
        }
    ];
    // ----- CERTIFICATIONS -----
    // const certifications = [
    //     { name: 'AWS Certified Machine Learning – Specialty', issuer: 'Amazon', year: '2024' },
    //     { name: 'TensorFlow Developer Certificate', issuer: 'Google', year: '2023' },
    //     { name: 'Hugging Face LLM Course', issuer: 'Hugging Face', year: '2024' }
    // ];

    const certifications = [
    {
        name: 'Mathematics for Machine Learning',
        issuer: 'Coursera',
        year: '2024',
        link: 'https://www.coursera.org/account/accomplishments/verify/I2D8LZROTPL2'
    },
    {
        name: 'Python for Data Science, AI and Development',
        issuer: 'Coursera',
        year: '2024',
        link: 'https://www.coursera.org/account/accomplishments/verify/P1ZPHOI2J4HA'
    },
    {
        name: 'Spoken English',
        issuer: "Saifur's",
        year: '2022'
    }
    ];

    // ----- EXTRACURRICULAR -----
    const extracurriculars = [
        {
            activity: 'IEEE Computer Society Student Branch',
            role: 'Chair (2025–2026) | Vice-Chair (2024–2025)',
            desc: 'Led the executive committee, organized technical events, and conducted an LLM workshop attended by 65+ students from multiple universities.'
        },
        {
            activity: 'Dhaka University IT Society (DUITS)',
            role: 'Executive (2026–Present) | Junior Executive (2025–2026)',
            desc: 'Organized and delivered workshops on MS Office, Python, Data Analysis, PC building, cybersecurity, and academic research for 600+ students.'
        }
    ];

    // ============================================================
    //  RENDER FUNCTIONS
    // ============================================================

    function renderCards(containerId, data, cardTemplate) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = data.map(item => cardTemplate(item)).join('');
    }

    // Experience cards
    renderCards('experienceContainer', experiences, exp => `
        <div class="card">
            <div class="icon-wrap"><i class="fas fa-briefcase"></i></div>
            <h3>${exp.title}</h3>
            <div class="sub">${exp.org} · ${exp.period}</div>
            <p>${exp.desc}</p>
            <div class="tag-group">${exp.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
    `);

    // Project cards
    // renderCards('projectContainer', projects, proj => `
    //     <div class="card">
    //         <div class="icon-wrap"><i class="fas fa-flask"></i></div>
    //         <h3>${proj.title}</h3>
    //         <div class="sub">${proj.subtitle}</div>
    //         <p>${proj.desc}</p>
    //         <div class="tag-group">${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    //     </div>
    // `);

        renderCards('projectContainer', projects, proj => `
        <div class="card">
            <div class="icon-wrap">
                <i class="fas fa-flask"></i>
            </div>

            <h3>${proj.title}</h3>

            <div class="sub">${proj.subtitle}</div>

            <p>${proj.desc}</p>

            <div class="tag-group">
                ${proj.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>

            <div class="project-links">
                <a href="${proj.github}" target="_blank" class="btn-github-link">
                    <i class="fab fa-github"></i> Code
                </a>
            </div>
        </div>
    `);

    // Education cards
    renderCards('educationContainer', education, edu => `
        <div class="card">
            <div class="icon-wrap"><i class="fas fa-graduation-cap"></i></div>
            <h3>${edu.degree}</h3>
            <div class="sub">${edu.school} · ${edu.year}</div>
            <p>${edu.desc}</p>
            <div class="tag-group">${edu.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
    `);

    // Skills
    const skillContainer = document.getElementById('skillContainer');
    if (skillContainer) {
        skillContainer.innerHTML = skills.map(s => `
            <div class="skill-card">
                <i class="fas ${s.icon}"></i>
                <h4>${s.name}</h4>
            </div>
        `).join('');
    }

    // Honors
    renderCards('honorsContainer', honors, h => `
        <div class="card">
            <div class="icon-wrap"><i class="fas fa-trophy"></i></div>
            <h3>${h.title}</h3>
            <div class="sub">${h.issuer}</div>
            <p>${h.desc}</p>
        </div>
    `);

    // Certifications
    renderCards('certContainer', certifications, cert => `
        <div class="card">
            <div class="icon-wrap"><i class="fas fa-certificate"></i></div>
            <h3>${cert.name}</h3>
            <div class="sub">${cert.issuer} · ${cert.year}</div>
        </div>
    `);

    // Extracurricular
    renderCards('extraContainer', extracurriculars, extra => `
        <div class="card">
            <div class="icon-wrap"><i class="fas fa-users"></i></div>
            <h3>${extra.activity}</h3>
            <p>${extra.desc}</p>
        </div>
    `);

    // // ============================================================
    // //  STATS COUNTER
    // // ============================================================
    // function animateCounter(elementId, target, suffix = '') {
    //     const el = document.getElementById(elementId);
    //     if (!el) return;
    //     let current = 0;
    //     const step = Math.ceil(target / 40);
    //     const timer = setInterval(() => {
    //         current += step;
    //         if (current >= target) {
    //             el.textContent = target + suffix;
    //             clearInterval(timer);
    //         } else {
    //             el.textContent = current + suffix;
    //         }
    //     }, 25);
    // }

    // setTimeout(() => {
    //     animateCounter('statProjects', 21, '+');
    //     animateCounter('statModels', 12);
    //     animateCounter('statPapers', 156);
    //     animateCounter('statCommits', 840);
    // }, 300);

    // ============================================================
    //  AVATAR HOVER
    // ============================================================
    const avatar = document.querySelector('.avatar-box');
    if (avatar) {
        avatar.addEventListener('mouseenter', () => {
            avatar.style.transition = '0.4s';
            avatar.style.boxShadow = '0 0 30px rgba(124, 92, 252, 0.3)';
        });
        avatar.addEventListener('mouseleave', () => {
            avatar.style.boxShadow = '0 20px 40px rgba(0,0,0,0.6)';
        });
    }

    console.log('%c👋 Md.Mahabub Hasan Mamun · ML Engineer | AI and Data Science Enthusiast', 'font-size:18px; font-weight:bold; color:#a78bfa;');
    console.log('%cFull portfolio — all sections loaded.', 'font-size:13px; color:#b3b9d1;');
})();
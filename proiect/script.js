// 1. Baza de date simulată (Array de obiecte)
const jobsData = [
    {
        id: 1,
        title: "Junior Frontend Developer",
        company: "Tech Solutions",
        location: "București (Hibrid)",
        type: "Full Time",
        initials: "TS"
    },
    {
        id: 2,
        title: "Internship Marketing",
        company: "Creative Agency",
        location: "Cluj-Napoca (Remote)",
        type: "Internship",
        initials: "CA"
    },
    {
        id: 3,
        title: "Backend Developer (Node.js)",
        company: "SoftSystems",
        location: "Timișoara",
        type: "Full Time",
        initials: "SS"
    },
    {
        id: 4,
        title: "Graphic Designer",
        company: "ArtBox",
        location: "Iași",
        type: "Part Time",
        initials: "AB"
    },
    {
        id: 5,
        title: "Internship HR",
        company: "People First",
        location: "Brașov",
        type: "Internship",
        initials: "PF"
    },
    {
        id: 6,
        title: "Data Analyst",
        company: "Big Data Corp",
        location: "București",
        type: "Full Time",
        initials: "BD"
    }
];

// 2. Selectarea elementelor din DOM
const jobsContainer = document.getElementById('jobs-container');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const searchBtn = document.getElementById('search-btn');

// 3. Funcția de afișare a joburilor (Render)
function displayJobs(jobs) {
    jobsContainer.innerHTML = ''; // Curăță conținutul existent

    if (jobs.length === 0) {
        jobsContainer.innerHTML = '<p style="text-align:center; width:100%;">Nu am găsit joburi conform criteriilor tale.</p>';
        return;
    }

    jobs.forEach(job => {
        // Creăm HTML pentru fiecare card
        const jobCard = `
            <div class="job-card">
                <div class="job-header">
                    <div class="company-logo">${job.initials}</div>
                    <span class="job-type">${job.type}</span>
                </div>
                <h3>${job.title}</h3>
                <p class="company-name">${job.company}</p>
                <p class="location">📍 ${job.location}</p>
                <a href="#" class="apply-btn">Aplică Acum</a>
            </div>
        `;
        // Adăugăm cardul în container
        jobsContainer.innerHTML += jobCard;
    });
}

// 4. Funcția de filtrare
function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filteredJobs = jobsData.filter(job => {
        // Verificăm dacă titlul se potrivește cu căutarea
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                              job.company.toLowerCase().includes(searchTerm);
        
        // Verificăm dacă tipul se potrivește cu filtrul
        const matchesCategory = category === 'all' || job.type === category;

        return matchesSearch && matchesCategory;
    });

    displayJobs(filteredJobs);
}

// 5. Event Listeners (Ascultă acțiunile utilizatorului)
// Căutare la click pe buton
searchBtn.addEventListener('click', filterJobs);

// Căutare în timp real (când tastezi)
searchInput.addEventListener('keyup', filterJobs);

// Filtrare la schimbarea categoriei
categoryFilter.addEventListener('change', filterJobs);

// 6. Inițializare (Afișează toate joburile la încărcarea paginii)
displayJobs(jobsData);
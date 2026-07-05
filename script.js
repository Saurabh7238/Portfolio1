document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // DOM Elements
    // ===========================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const sidebarHeader = document.querySelector('.sidebar-header');
    const sidebarNav = document.querySelector('.sidebar-nav');

    // ===========================
    // Mobile Menu
    // ===========================
    const menuToggle = document.createElement('button');
    menuToggle.classList.add('menu-toggle');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    if (sidebarHeader) {
        sidebarHeader.appendChild(menuToggle);

        menuToggle.addEventListener('click', () => {
            sidebarNav.classList.toggle('active');

            menuToggle.innerHTML = sidebarNav.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });
    }

    // ===========================
    // Smooth Scroll
    // ===========================
    navLinks.forEach(link => {

        link.addEventListener('click', function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

            navLinks.forEach(a => a.classList.remove("active"));
            this.classList.add("active");

            if (sidebarNav.classList.contains("active")) {
                sidebarNav.classList.remove("active");
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }

        });

    });

    // ===========================
    // Active Section
    // ===========================
    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => link.classList.remove("active"));

                const active = document.querySelector(
                    `.sidebar-nav a[href="#${entry.target.id}"]`
                );

                if (active) active.classList.add("active");

            }

        });

    }, {
        threshold: 0.5
    });

    sections.forEach(section => observer.observe(section));

    // ===========================
    // Projects
    // ===========================
    const projects = [

        {
            title: "Gram-Panchayat Portal",
            description:
                "A digital portal developed using Next.js and MongoDB to streamline village administration and public services.",
            image: "favicon.png",
            tags: [
                "Next.js",
                "MongoDB",
                "React",
                "HTML",
                "CSS"
            ],
            liveLink: "https://www.grampanchayatchiutahara.online/",
            githubLink: "https://github.com/Saurabh7238/New_Village"
        },

        {
            title: "College Event Host",
            description:
                "Responsive website for hosting college events built using HTML, CSS and JavaScript.",
            image: "https://picsum.photos/400/220?random=2",
            tags: [
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive"
            ],
            liveLink: "https://collage-event-beta.vercel.app/",
            githubLink: "https://github.com/Saurabh7238"
        }

    ];

    const projectGrid = document.querySelector(".project-grid");

    if (projectGrid) {

        projectGrid.innerHTML = "";

        projects.forEach(project => {

            const card = document.createElement("div");
            card.className = "project-card";

            card.innerHTML = `
                <img
                    src="${project.image}"
                    alt="${project.title}"
                    loading="lazy"
                    onerror="this.src='https://placehold.co/400x220?text=Project+Image';"
                >

                <div class="project-info">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tags">
                        ${project.tags
                            .map(tag => `<span class="project-tag">${tag}</span>`)
                            .join("")}
                    </div>

                    <div class="project-links">

                        <a href="${project.liveLink}" target="_blank">
                            <i class="fas fa-external-link-alt"></i>
                            Live Demo
                        </a>

                        <a href="${project.githubLink}" target="_blank">
                            <i class="fab fa-github"></i>
                            GitHub
                        </a>

                    </div>

                </div>
            `;

            projectGrid.appendChild(card);

        }); 

    }

    // ===========================
    // Default Active Link
    // ===========================
    if (navLinks.length) {
        navLinks[0].classList.add("active");
    }

});
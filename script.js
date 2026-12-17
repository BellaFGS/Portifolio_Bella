// ==============================
// MENU MOBILE
// ==============================

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle?.addEventListener('click', () => {
    const open = siteNav?.classList.toggle('is-open') ?? false;

    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
        'aria-label',
        open ? 'Fechar menu' : 'Abrir menu'
    );
});

document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
        siteNav?.classList.remove('is-open');

        menuToggle?.setAttribute('aria-expanded', 'false');
        menuToggle?.setAttribute('aria-label', 'Abrir menu');
    });
});


// ==============================
// FILTRO DE PROJETOS
// ==============================

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => {
            item.classList.remove('is-active');
        });

        button.classList.add('is-active');

        const filter = button.dataset.filter;

        projectCards.forEach((card) => {
            const visible =
                filter === 'all' ||
                card.dataset.category === filter;

            card.classList.toggle('is-hidden', !visible);
        });
    });
});




// ==============================
// ANIMAÇÃO DE REVEAL
// ==============================

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll('.reveal').forEach((element) => {
    observer.observe(element);
});


/* ==============================
   PROJETOS - VER MAIS / ESCONDER
   ============================== */
const toggleProjectsButton = document.getElementById("toggle-projects");
const PROJECTS_LIMIT = 3;

let selectedFilter = "all";
let showAllProjects = false;

function updateProjects() {
  // Seleciona apenas os projetos correspondentes ao filtro
  const filteredProjects = Array.from(projectCards).filter(card => {
    return selectedFilter === "all" ||
      card.dataset.category === selectedFilter;
  });

  // Controla a quantidade de projetos exibidos
  filteredProjects.forEach((card, index) => {
    const shouldShow = showAllProjects || index < PROJECTS_LIMIT;

    card.classList.toggle("is-hidden", !shouldShow);
  });

  // Atualiza o botão
  if (filteredProjects.length <= PROJECTS_LIMIT) {
    toggleProjectsButton.classList.add("is-hidden");
  } else {
    toggleProjectsButton.classList.remove("is-hidden");
    toggleProjectsButton.textContent = showAllProjects
      ? "ESCONDER"
      : "VER MAIS";
  }
}

// Alterna entre exibir todos ou somente os três primeiros
toggleProjectsButton.addEventListener("click", () => {
  showAllProjects = !showAllProjects;
  updateProjects();
});

// Gerencia os filtros
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Atualiza o filtro selecionado
    filterButtons.forEach(btn => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    selectedFilter = button.dataset.filter;

    // Reinicia a exibição
    showAllProjects = false;

    updateProjects();
  });
});

// Inicialização
updateProjects();


// ==============================
// ANO DO RODAPÉ
// ==============================

const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==============================
// PAGINAÇÃO DAS FERRAMENTAS
// ==============================

const toolsGrid = document.querySelector('.tools-grid');
const toolsPagination = document.querySelector('#tools-pagination');

if (toolsGrid && toolsPagination) {
    const toolCards = Array.from(
        toolsGrid.querySelectorAll('.tool-card')
    );

    // Ajuste a quantidade de ferramentas por página aqui (ex: 8 ou 16)
    const toolsPerPage = 16; 
    let currentToolsPage = 1;

    function renderTools() {
        const totalPages = Math.ceil(
            toolCards.length / toolsPerPage
        );

        const start = (currentToolsPage - 1) * toolsPerPage;
        const end = start + toolsPerPage;

        toolCards.forEach((card) => {
            card.style.display = 'none';
        });

        toolCards.forEach((card, index) => {
            if (index >= start && index < end) {
                card.style.display = '';
            }
        });

        renderToolsPagination(totalPages);
    }

    function renderToolsPagination(totalPages) {
        toolsPagination.innerHTML = '';

        if (totalPages <= 1) {
            return;
        }

        for (let page = 1; page <= totalPages; page++) {
            const button = document.createElement('button');

            button.type = 'button';
            button.textContent = page;

            button.setAttribute(
                'aria-label',
                `Ir para a página ${page}`
            );

            if (page === currentToolsPage) {
                button.classList.add('active');
                button.setAttribute(
                    'aria-current',
                    'page'
                );
            }

            button.addEventListener('click', () => {
                currentToolsPage = page;
                renderTools();

                toolsGrid.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });

            toolsPagination.appendChild(button);
        }
    }

    renderTools();
}

// ==============================
// FILTRO E PAGINAÇÃO DOS CERTIFICADOS
// ==============================

const certificatesList =
    document.getElementById('certificates-list');

if (certificatesList) {

    const allCertificates = Array.from(
        certificatesList.querySelectorAll('.learning-row')
    );

    const yearFilters =
        document.querySelectorAll('.year-filter');

    const pageNumbers =
        document.getElementById('cert-page-numbers');

    const certificatesPrevButton =
        document.getElementById('cert-prev');

    const certificatesNextButton =
        document.getElementById('cert-next');

    const certificatesPerPage = 6;

    let currentPage = 1;
    let selectedYear = 'all';

    let filteredCertificates = [...allCertificates];


    // ------------------------------
    // FILTRAR POR ANO
    // ------------------------------

    function filterCertificates() {

        if (selectedYear === 'all') {
            filteredCertificates = [...allCertificates];
        } else {
            filteredCertificates = allCertificates.filter(
                (certificate) => {
                    const year =
                        certificate.querySelector('time')?.textContent.trim();

                    return year === selectedYear;
                }
            );
        }

        currentPage = 1;

        renderCertificates();
        scrollToCertificates();
    }


    // ------------------------------
    // RENDERIZAR CERTIFICADOS
    // ------------------------------

    function renderCertificates() {

        const start =
            (currentPage - 1) * certificatesPerPage;

        const end =
            start + certificatesPerPage;

        // Esconde todos primeiro
        allCertificates.forEach((certificate) => {
            certificate.style.display = 'none';
        });

        // Mostra somente os certificados da página atual
        filteredCertificates.forEach(
            (certificate, index) => {

                if (index >= start && index < end) {
                    certificate.style.display = '';
                }
            }
        );

        renderPagination();
        updateCertificateButtons();
    }


    // ------------------------------
    // PAGINAÇÃO
    // ------------------------------

    function renderPagination() {

        if (!pageNumbers) {
            return;
        }

        pageNumbers.innerHTML = '';

        const totalPages = Math.ceil(
            filteredCertificates.length /
            certificatesPerPage
        );

        // Se não houver mais de uma página,
        // não precisamos mostrar números.
        if (totalPages <= 1) {
            return;
        }

        for (
            let page = 1;
            page <= totalPages;
            page++
        ) {

            const button =
                document.createElement('button');

            button.type = 'button';
            button.textContent = page;

            button.setAttribute(
                'aria-label',
                `Ir para a página ${page}`
            );

            if (page === currentPage) {
                button.classList.add('active');

                button.setAttribute(
                    'aria-current',
                    'page'
                );
            }

            button.addEventListener('click', () => {

                currentPage = page;

                renderCertificates();
                scrollToCertificates();
            });

            pageNumbers.appendChild(button);
        }
    }


    // ------------------------------
    // BOTÕES ANTERIOR / PRÓXIMO
    // ------------------------------

    function updateCertificateButtons() {

        const totalPages = Math.ceil(
            filteredCertificates.length /
            certificatesPerPage
        );

        if (certificatesPrevButton) {
            certificatesPrevButton.disabled =
                currentPage === 1 ||
                totalPages <= 1;
        }

        if (certificatesNextButton) {
            certificatesNextButton.disabled =
                currentPage === totalPages ||
                totalPages <= 1;
        }
    }


    // ------------------------------
    // SCROLL
    // ------------------------------

    function scrollToCertificates() {

        certificatesList.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }


    // ------------------------------
    // EVENTO DOS FILTROS
    // ------------------------------

    yearFilters.forEach((button) => {

        button.addEventListener('click', () => {

            yearFilters.forEach((item) => {
                item.classList.remove('is-active');
            });

            button.classList.add('is-active');

            selectedYear =
                button.dataset.year;

            filterCertificates();
        });
    });


    // ------------------------------
    // BOTÃO ANTERIOR
    // ------------------------------

    certificatesPrevButton?.addEventListener(
        'click',
        () => {

            if (currentPage > 1) {

                currentPage--;

                renderCertificates();
                scrollToCertificates();
            }
        }
    );


    // ------------------------------
    // BOTÃO PRÓXIMO
    // ------------------------------

    certificatesNextButton?.addEventListener(
        'click',
        () => {

            const totalPages = Math.ceil(
                filteredCertificates.length /
                certificatesPerPage
            );

            if (currentPage < totalPages) {

                currentPage++;

                renderCertificates();
                scrollToCertificates();
            }
        }
    );


    // Renderização inicial
    renderCertificates();
}


/* ==============================
   TRAJETÓRIA - CARROSSEL
   ============================== */

const journeyCarousel = document.querySelector('.journey-carousel');

if (journeyCarousel) {

    const journeyTrack = journeyCarousel.querySelector('.journey-track');
    const journeyTabs = document.querySelectorAll('.journey-tab');
    const prevButton = journeyCarousel.querySelector('.journey-prev');
    const nextButton = journeyCarousel.querySelector('.journey-next');
    const indicators = journeyCarousel.querySelector('.journey-indicators');

    const allJourneyCards = Array.from(
        journeyTrack.querySelectorAll('.journey-card')
    );

    let visibleCards = [...allJourneyCards];
    let activeIndex = 0;

    // Retorna os cartões atualmente visíveis
    function getVisibleCards() {
        return Array.from(
            journeyTrack.querySelectorAll('.journey-card')
        );
    }

    // Atualiza cartão central e indicadores
    function updateJourneyState() {

        const cards = getVisibleCards();

        cards.forEach((card, index) => {
            card.classList.toggle('is-centered', index === activeIndex);
        });

        indicators.querySelectorAll('.journey-dot').forEach((dot, index) => {
            dot.classList.toggle('is-active', index === activeIndex);

            dot.setAttribute(
                'aria-current',
                index === activeIndex ? 'true' : 'false'
            );
        });

        prevButton.disabled = activeIndex === 0;
        nextButton.disabled = activeIndex === cards.length - 1;
    }

    // Centraliza um cartão
    function goToJourneyCard(index, smooth = true) {

        const cards = getVisibleCards();

        if (!cards.length) return;

        activeIndex = Math.max(
            0,
            Math.min(index, cards.length - 1)
        );

        cards[activeIndex].scrollIntoView({
            behavior: smooth ? 'smooth' : 'instant',
            block: 'nearest',
            inline: 'center'
        });

        updateJourneyState();
    }

    // Cria os indicadores
    function createJourneyIndicators() {

        indicators.innerHTML = '';

        visibleCards.forEach((card, index) => {

            const dot = document.createElement('button');

            dot.type = 'button';
            dot.className = 'journey-dot';

            dot.setAttribute(
                'aria-label',
                `Ir para experiência ${index + 1}`
            );

            dot.addEventListener('click', () => {
                goToJourneyCard(index);
            });

            indicators.appendChild(dot);
        });
    }

    // Atualiza o carrossel de acordo com o filtro
    function filterJourney(category) {

        visibleCards = allJourneyCards.filter(card => {
            return category === 'todos' ||
                card.dataset.category === category;
        });

        // Remove cartões do DOM sem perder os originais
        journeyTrack.innerHTML = '';

        visibleCards.forEach(card => {
            journeyTrack.appendChild(card);
        });

        activeIndex = 0;

        createJourneyIndicators();

        if (visibleCards.length) {
            goToJourneyCard(0, false);
        }

        prevButton.disabled = true;
        nextButton.disabled = visibleCards.length <= 1;
    }

    // Navegação pelas setas
    prevButton.addEventListener('click', () => {
        goToJourneyCard(activeIndex - 1);
    });

    nextButton.addEventListener('click', () => {
        goToJourneyCard(activeIndex + 1);
    });

    // Filtros
    journeyTabs.forEach(tab => {

        tab.addEventListener('click', () => {

            journeyTabs.forEach(item => {
                item.classList.remove('is-active');
            });

            tab.classList.add('is-active');

            filterJourney(tab.dataset.category);
        });
    });

    // Identifica o cartão mais próximo do centro durante a rolagem
    let scrollTimeout;

    journeyTrack.addEventListener('scroll', () => {

        clearTimeout(scrollTimeout);

        scrollTimeout = setTimeout(() => {

            const cards = getVisibleCards();

            if (!cards.length) return;

            const trackCenter =
                journeyTrack.getBoundingClientRect().left +
                journeyTrack.clientWidth / 2;

            let closestIndex = 0;
            let closestDistance = Infinity;

            cards.forEach((card, index) => {

                const rect = card.getBoundingClientRect();
                const cardCenter = rect.left + rect.width / 2;

                const distance = Math.abs(
                    trackCenter - cardCenter
                );

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestIndex = index;
                }
            });

            activeIndex = closestIndex;
            updateJourneyState();

        }, 80);
    });

    // Inicialização
    filterJourney('todos');
}


const contactEmail = document.querySelector('#contact-email');

if (contactEmail) {
  const email = 'allebstrix.dev@gmail.com';
  const subject = 'Contato pelo portfólio';

  const body = `Olá, Bella!

Encontrei seu portfólio e gostaria de conversar sobre um possível projeto.

Tenho interesse em:
[descreva brevemente sua ideia, necessidade ou projeto]

Fico no aguardo para conversarmos melhor.

Atenciosamente,
[Seu nome]`;

  const gmailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(email)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  contactEmail.href = gmailUrl;
}

const journeyTabs = document.querySelectorAll('.journey-tab');
const journeyCards = document.querySelectorAll('.journey-card');

if (journeyTabs.length && journeyCards.length) {
  journeyTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      // Atualiza o botão ativo
      journeyTabs.forEach((item) => {
        item.classList.remove('is-active');
      });

      tab.classList.add('is-active');

      // Filtra os cards
      journeyCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        if (category === 'todos' || cardCategory === category) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}
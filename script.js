// ============================================
// DATABASE: Articles et Catégories
// ============================================

const ARTICLES = {
    'nba-favorites': {
        id: 'nba-favorites',
        title: 'Les favoris pour le titre NBA 2024',
        category: 'nba',
        categoryName: 'NBA',
        author: 'Coach Thomas',
        date: '2023-11-28',
        dateFormatted: '28 Novembre 2023',
        image: './img/favori-titre.jpg',
        imageAlt: 'Trophée NBA',
        excerpt: 'Analyse des forces en présence pour cette nouvelle saison qui s\'annonce explosive.',
        content: `
            <p>La saison NBA 2024 s'annonce comme l'une des plus ouvertes de ces dernières années. Alors que les Denver Nuggets remettent leur titre en jeu, plusieurs prétendants ont affûté leurs armes.</p>

            <h2>Denver Nuggets : La force tranquille</h2>
            <p>Avec Nikola Jokic au sommet de son art, les champions en titre restent l'équipe à battre. Leur collectif est parfaitement huilé et la continuité est leur plus grand atout.</p>

            <h2>Boston Celtics : L'heure de vérité</h2>
            <p>Après l'arrivée de Jrue Holiday et Kristaps Porzingis, les Celtics ont sans doute le meilleur 5 majeur de la ligue sur le papier. Jayson Tatum doit maintenant prouver qu'il peut mener son équipe jusqu'au bout.</p>

            <h2>Milwaukee Bucks : Le duo de choc</h2>
            <p>L'association Giannis Antetokounmpo - Damian Lillard fait trembler toutes les défenses. Si la mayonnaise prend, ils seront inarrêtables offensivement.</p>

            <h2>Phoenix Suns : Le Big Three</h2>
            <p>Kevin Durant, Devin Booker et Bradley Beal forment un trio offensif redoutable. Leur principal défi sera de rester en bonne santé tout au long de la saison.</p>
        `
    },
    'dribble': {
        id: 'dribble',
        title: '5 exercices pour améliorer son dribble',
        category: 'training',
        categoryName: 'Entraînement',
        author: 'Coach Thomas',
        date: '2023-11-25',
        dateFormatted: '25 Novembre 2023',
        image: './img/Stephen-Curry-Dribble-training.jpg',
        imageAlt: 'Joueur qui dribble',
        excerpt: 'Des drills simples à réaliser chez soi pour devenir un as du crossover.',
        content: `
            <p>Le dribble est l'une des compétences fondamentales du basket. Voici 5 exercices progressifs pour développer votre maniement de balle et devenir un vrai meneur de jeu.</p>

            <h2>1. Le dribble stationnaire</h2>
            <p>Commencez par maîtriser le dribble sur place. Alternez main droite et main gauche, en gardant les yeux levés. Variez la hauteur du rebond : bas pour la protection, haut pour la vitesse.</p>

            <h2>2. Le crossover</h2>
            <p>Le mouvement signature pour changer de main. Partez d'un dribble bas, faites rebondir le ballon devant vous en diagonale, et récupérez-le avec l'autre main. Accélérez progressivement.</p>

            <h2>3. Le between the legs</h2>
            <p>Passez le ballon entre vos jambes d'une main à l'autre. Commencez lentement, puis augmentez la vitesse. Cet exercice améliore coordination et confiance.</p>

            <h2>4. Le behind the back</h2>
            <p>Faites passer le ballon derrière votre dos. Utilisez le poignet pour donner de l'effet. C'est un mouvement avancé qui impressionne et déstabilise les défenseurs.</p>

            <h2>5. Le combo drill</h2>
            <p>Enchaînez tous les mouvements précédents en continu : crossover, between the legs, behind the back. Répétez pendant 5 minutes chaque jour pour des résultats rapides.</p>
        `
    },
    'streetball-nyc': {
        id: 'streetball-nyc',
        title: 'L\'histoire du Streetball à New York',
        category: 'streetball',
        categoryName: 'Streetball',
        author: 'Coach Thomas',
        date: '2023-11-20',
        dateFormatted: '20 Novembre 2023',
        image: './img/streetball.jpg',
        imageAlt: 'Terrain de streetball The Cage',
        excerpt: 'Retour sur les terrains mythiques de Rucker Park et The Cage.',
        content: `
            <p>New York est le berceau du streetball moderne. Des terrains légendaires ont vu naître des styles de jeu uniques et des légendes urbaines qui ont marqué l'histoire du basket.</p>

            <h2>Rucker Park : Le temple du streetball</h2>
            <p>Situé à Harlem, Rucker Park est sans doute le terrain de basket le plus célèbre au monde. Depuis les années 1950, il accueille l'EBC (Entertainer's Basketball Classic), où des stars NBA viennent affronter les meilleurs joueurs de rue.</p>

            <h2>The Cage : West 4th Street Courts</h2>
            <p>Entouré de grillages, ce terrain de Greenwich Village est devenu iconique. Son atmosphère électrique et son niveau de jeu intense en font un passage obligé pour tout joueur qui se respecte.</p>

            <h2>Les légendes du bitume</h2>
            <p>Earl "The Goat" Manigault, Rafer Alston "Skip to my Lou", ou encore Joe "The Destroyer" Hammond : ces joueurs n'ont jamais brillé en NBA, mais sont des dieux du streetball new-yorkais.</p>

            <h2>L'influence culturelle</h2>
            <p>Le streetball new-yorkais a influencé le hip-hop, la mode et le cinéma. Des films comme "Above the Rim" ou "He Got Game" capturent cette essence unique du basket de rue.</p>
        `
    },
    'sneakers-evolution': {
        id: 'sneakers-evolution',
        title: 'L\'évolution des sneakers de basket',
        category: 'culture',
        categoryName: 'Culture Basket',
        author: 'Coach Thomas',
        date: '2023-11-15',
        dateFormatted: '15 Novembre 2023',
        image: './img/evolution.jpg',
        imageAlt: 'Collection de sneakers de basket',
        excerpt: 'De la Converse All-Star aux modèles high-tech d\'aujourd\'hui, voyage dans l\'histoire des chaussures de basket.',
        content: `
            <p>Les sneakers de basket ont évolué d'un simple équipement sportif à un véritable phénomène culturel mondial. Retour sur cette transformation fascinante.</p>

            <h2>Les années pionnières (1917-1980)</h2>
            <p>Tout commence avec la Converse All-Star en 1917, popularisée par Chuck Taylor. Simple, en toile, elle dominera le marché pendant des décennies. Dans les années 70, Adidas et Puma entrent dans la danse avec des modèles plus techniques.</p>

            <h2>L'ère Jordan (1984-2000)</h2>
            <p>1984 marque un tournant : Nike lance la Air Jordan 1 avec Michael Jordan. Interdite par la NBA pour ses couleurs, elle devient instantanément iconique. C'est le début de la fusion entre sport et culture urbaine.</p>

            <h2>L'innovation technologique (2000-2015)</h2>
            <p>Les marques rivalisent d'innovations : Zoom Air, Boost, Flyknit... Les chaussures deviennent de véritables laboratoires technologiques. Kobe Bryant, LeBron James et Kevin Durant obtiennent leurs propres lignes signature.</p>

            <h2>Le retro et le lifestyle (2015-aujourd'hui)</h2>
            <p>Les modèles vintage reviennent en force. Les Jordan 1, Dunk et Air Force 1 se vendent plus que jamais, portées par des non-basketteurs. Les collaborations avec des designers et artistes explosent.</p>

            <h2>L'impact culturel</h2>
            <p>Aujourd'hui, les sneakers de basket transcendent le sport. Elles sont des objets de collection, des symboles de statut social, et un élément central de la mode streetwear mondiale.</p>
        `
    }
};

const CATEGORIES = {
    'nba': {
        id: 'nba',
        name: 'NBA',
        title: 'NBA : La Grande Ligue',
        description: 'Analyses approfondies, rumeurs de transferts et histoire de la meilleure ligue de basket au monde. Suivez l\'actualité des 30 franchises et de vos joueurs préférés.',
        articles: ['nba-favorites']
    },
    'training': {
        id: 'training',
        name: 'Entraînement',
        title: 'Entraînement : Progressez sur le terrain',
        description: 'Techniques, exercices pratiques et conseils d\'experts pour améliorer votre jeu. Du débutant au joueur confirmé, trouvez les drills qui vous feront progresser.',
        articles: ['dribble']
    },
    'streetball': {
        id: 'streetball',
        name: 'Streetball',
        title: 'Streetball : L\'essence du jeu de rue',
        description: 'Plongez dans la culture du basket de rue, ses terrains mythiques et ses légendes. Découvrez l\'histoire et l\'impact culturel du streetball à travers le monde.',
        articles: ['streetball-nyc']
    },
    'culture': {
        id: 'culture',
        name: 'Culture Basket',
        title: 'Culture Basket : Au-delà du terrain',
        description: 'Sneakers, histoire, lifestyle et impact culturel du basketball. Explorez comment le basket a influencé la mode, la musique et la société.',
        articles: ['sneakers-evolution']
    }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// ARTICLE PAGE LOGIC
// ============================================

function loadArticle() {
    const articleId = getUrlParameter('id');
    const article = ARTICLES[articleId];

    const contentDiv = document.getElementById('article-content');
    const errorDiv = document.getElementById('article-error');
    const breadcrumbsNav = document.getElementById('breadcrumbs');
    const pageTitle = document.getElementById('page-title');

    if (!article) {
        // Article not found
        contentDiv.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.focus();
        return;
    }

    // Update page title
    if (pageTitle) {
        pageTitle.textContent = `${article.title} - Dunkologie`;
    }

    // Generate breadcrumbs
    if (breadcrumbsNav) {
        breadcrumbsNav.innerHTML = `
            <ol>
                <li><a href="index.html">Accueil</a></li>
                <li><a href="category.html?id=${article.category}">${escapeHtml(article.categoryName)}</a></li>
                <li><span aria-current="page">${escapeHtml(article.title)}</span></li>
            </ol>
        `;
    }

    // Generate article content
    contentDiv.innerHTML = `
        <article>
            <header>
                <h1>${escapeHtml(article.title)}</h1>
                <p>Publié le <time datetime="${article.date}">${article.dateFormatted}</time> par <span class="author">${escapeHtml(article.author)}</span></p>
            </header>

            <img src="${article.image}" alt="${escapeHtml(article.imageAlt)}" width="1200" height="600"
                style="width: 100%; height: auto; border: 2px solid var(--black); margin-bottom: var(--spacing-lg);">

            <div class="content">
                ${article.content}
            </div>
        </article>
    `;
}

// ============================================
// CATEGORY PAGE LOGIC
// ============================================

function loadCategory() {
    const categoryId = getUrlParameter('id');
    const category = CATEGORIES[categoryId];

    const contentDiv = document.getElementById('category-content');
    const errorDiv = document.getElementById('category-error');
    const breadcrumbsNav = document.getElementById('breadcrumbs');
    const pageTitle = document.getElementById('page-title');

    if (!category) {
        // Category not found
        contentDiv.style.display = 'none';
        errorDiv.style.display = 'block';
        errorDiv.focus();
        return;
    }

    // Update page title
    if (pageTitle) {
        pageTitle.textContent = `${category.name} - Dunkologie`;
    }

    // Generate breadcrumbs
    if (breadcrumbsNav) {
        breadcrumbsNav.innerHTML = `
            <ol>
                <li><a href="index.html">Accueil</a></li>
                <li><span aria-current="page">${escapeHtml(category.name)}</span></li>
            </ol>
        `;
    }

    // Generate category content
    let articlesHtml = '';
    category.articles.forEach(articleId => {
        const article = ARTICLES[articleId];
        if (article) {
            articlesHtml += `
                <article class="card">
                    <img src="${article.image}" alt="${escapeHtml(article.imageAlt)}" width="400" height="200"
                        style="width: 100%; height: 200px; object-fit: cover; margin-bottom: var(--spacing-sm); border: 1px solid var(--black);">
                    <h2><a href="article.html?id=${article.id}">${escapeHtml(article.title)}</a></h2>
                    <p>${escapeHtml(article.excerpt)}</p>
                    <a href="article.html?id=${article.id}">Lire la suite</a>
                </article>
            `;
        }
    });

    contentDiv.innerHTML = `
        <h1>${escapeHtml(category.title)}</h1>
        <p>${escapeHtml(category.description)}</p>
        <div class="card-grid">
            ${articlesHtml}
        </div>
    `;
}

// ============================================
// CONTACT FORM LOGIC
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    const errorSummary = document.getElementById('error-summary');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            errorSummary.classList.add('visible');
            errorSummary.focus();
        });
    }
}

// ============================================
// CATEGORIES LIST PAGE LOGIC
// ============================================

function loadCategoriesList() {
    const categoriesListDiv = document.getElementById('categories-list');

    if (!categoriesListDiv) return;

    let categoriesHtml = '';

    for (const categoryId in CATEGORIES) {
        const category = CATEGORIES[categoryId];
        categoriesHtml += `
            <article class="card">
                <h2><a href="category.html?id=${category.id}">${escapeHtml(category.name)}</a></h2>
                <p>${escapeHtml(category.description)}</p>
                <a href="category.html?id=${category.id}">Voir les articles</a>
            </article>
        `;
    }

    categoriesListDiv.innerHTML = categoriesHtml;
}

// ============================================
// ARTICLES LIST PAGE LOGIC
// ============================================


function loadArticlesList() {
    const articlesListDiv = document.getElementById('articles-list');

    if (!articlesListDiv) return;

    let articlesHtml = '';

    for (const articleId in ARTICLES) {
        const article = ARTICLES[articleId];
        articlesHtml += `
            <article class="card">
                <img src="${article.image}" alt="${escapeHtml(article.imageAlt)}" width="400" height="200"
                    style="width: 100%; height: 200px; object-fit: cover; margin-bottom: var(--spacing-sm); border: 1px solid var(--black);">
                <h2><a href="article.html?id=${article.id}">${escapeHtml(article.title)}</a></h2>
                <p><strong>Catégorie:</strong> <a href="category.html?id=${article.category}">${escapeHtml(article.categoryName)}</a></p>
                <p>${escapeHtml(article.excerpt)}</p>
                <a href="article.html?id=${article.id}">Lire la suite</a>
            </article>
        `;
    }

    articlesListDiv.innerHTML = articlesHtml;
}


// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'article.html') {
        loadArticle();
    } else if (currentPage === 'category.html') {
        loadCategory();
    } else if (currentPage === 'categories.html') {
        loadCategoriesList();
    } else if (currentPage === 'articles.html') {
        loadArticlesList();
    } else if (currentPage === 'contact.html') {
        initContactForm();
    }
});

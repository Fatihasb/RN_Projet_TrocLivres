import {
  CATALOG_KEYS,
  getBooks,
  getCatalogData,
  getDemoUsers,
  saveBooks,
  setCatalogData,
} from './storage';

const SEED_VERSION = 1;

const student = (id, fullName, email, group, year) => ({
  id,
  fullName,
  email,
  school: 'EMSI Casablanca',
  group,
  year,
});

const students = [
  student('u1', 'Sara Benali', 'sara@emsi.ma', 'A', '2ème année'),
  student('u2', 'Youssef El Amrani', 'youssef@emsi.ma', 'B', '2ème année'),
  student('u3', 'Imane Cherkaoui', 'imane.cherkaoui@emsi.ma', 'A', '1ère année'),
  student('u4', 'Omar Bennani', 'omar.bennani@emsi.ma', 'C', '3ème année'),
  student('u5', 'Salma Alaoui', 'salma.alaoui@emsi.ma', 'B', '1ère année'),
  student('u6', 'Mehdi Tazi', 'mehdi.tazi@emsi.ma', 'D', '2ème année'),
  student('u7', 'Khadija Idrissi', 'khadija.idrissi@emsi.ma', 'A', '3ème année'),
  student('u8', 'Anas Lahlou', 'anas.lahlou@emsi.ma', 'C', '1ère année'),
  student('u9', 'Hajar Berrada', 'hajar.berrada@emsi.ma', 'B', '3ème année'),
  student('u10', 'Ayoub Fassi', 'ayoub.fassi@emsi.ma', 'D', '1ère année'),
  student('u11', 'Zineb Ouazzani', 'zineb.ouazzani@emsi.ma', 'A', '2ème année'),
  student('u12', 'Reda Squalli', 'reda.squalli@emsi.ma', 'C', '2ème année'),
  student('u13', 'Meryem Benkirane', 'meryem.benkirane@emsi.ma', 'D', '3ème année'),
  student('u14', 'Hamza Chraibi', 'hamza.chraibi@emsi.ma', 'B', '1ère année'),
  student('u15', 'Nada El Idrissi', 'nada.elidrissi@emsi.ma', 'C', '3ème année'),
];

const book = (id, ownerId, title, author, subject, isAvailable, description, isbn = '') => ({
  id,
  ownerId,
  title,
  author,
  subject,
  isAvailable,
  description,
  isbn,
  coverUrl: '',
});

const books = [
  book('b1', 'u1', 'Analyse 1', 'Jean-Marie Monier', 'Mathématiques', true, 'Cours et exercices corrigés de première année.', '9782100772822'),
  book('b2', 'u1', "L'Étranger", 'Albert Camus', 'Roman', true, "Roman d'Albert Camus, collection Folio.", '9782070360024'),
  book('b3', 'u2', 'Algorithmique', 'Thomas Cormen', 'Informatique', true, 'Introduction aux algorithmes et structures de données.', '9782100547420'),
  book('b4', 'u2', 'Le Petit Prince', 'Antoine de Saint-Exupéry', 'Roman', false, 'Un classique de la littérature.', '9782070612758'),
  book('b5', 'u3', 'Programmation en C', 'Claude Delannoy', 'Informatique', true, 'Apprentissage du langage C par la pratique.', '9782212673789'),
  book('b6', 'u3', 'Physique générale', 'Douglas Giancoli', 'Physique', true, 'Mécanique et thermodynamique, 1ère année.', '9782804162281'),
  book('b7', 'u4', "Systèmes d'exploitation", 'Abraham Silberschatz', 'Informatique', true, 'Processus, mémoire et systèmes de fichiers.', '9782804169303'),
  book('b8', 'u4', 'Comptabilité générale', 'Béatrice Grandguillot', 'Gestion', false, 'Bases de la comptabilité et écritures courantes.', '9782295012345'),
  book('b9', 'u5', 'Probabilités et statistiques', 'Jean-Pierre Lecoutre', 'Mathématiques', true, "Cours et exercices pour l'informatique.", '9782100794053'),
  book('b10', 'u5', '1984', 'George Orwell', 'Roman', true, 'Roman dystopique, collection Folio.', '9782070368228'),
  book('b11', 'u6', 'HTML & CSS', 'Mathieu Nebra', 'Informatique', true, 'Créez vos premiers sites web, OpenClassrooms.', '9782212675837'),
  book('b12', 'u6', 'Analyse 2', 'Jean-Marie Monier', 'Mathématiques', true, 'Intégrales et séries, deuxième semestre.', '9782100772839'),
  book('b13', 'u7', 'Marketing digital', 'Rémy Marrone', 'Gestion', true, 'Stratégies web, réseaux sociaux et SEO.', '9782212572341'),
  book('b14', 'u7', 'UML 2', 'Pascal Roques', 'Informatique', true, "Modélisation des systèmes d'information.", '9782212126766'),
  book('b15', 'u8', 'Machine Learning', 'Aurélien Géron', 'Informatique', false, 'Apprentissage automatique avec scikit-learn et TensorFlow.', '9782100802536'),
  book('b16', 'u8', 'Électronique de base', 'Thomas Floyd', 'Physique', true, 'Circuits et composants, cours et exercices.', '9782804158147'),
  book('b17', 'u9', 'Structures de données en Java', 'Robert Sedgewick', 'Informatique', true, 'Listes, arbres et algorithmes de tri en Java.', '9782744075518'),
  book('b18', 'u9', "Harry Potter à l'école des sorciers", 'J.K. Rowling', 'Roman', true, 'Tome 1 de la saga, édition Gallimard.', '9782070584628'),
  book('b19', 'u10', 'Développement web avec React', 'Robin Wieruch', 'Informatique', true, 'Composants, hooks et routage côté client.', '9781098139132'),
  book('b20', 'u10', 'Mathématiques discrètes', 'Kenneth Rosen', 'Mathématiques', true, 'Logique, graphes et combinatoire.'),
  book('b21', 'u11', 'Python pour la data science', 'Wes McKinney', 'Informatique', true, 'Pandas, NumPy et analyse de données.', '9782100803328'),
  book('b22', 'u11', 'Physique quantique', 'Claude Cohen-Tannoudji', 'Physique', true, 'Introduction aux concepts fondamentaux.', '9782840497269'),
  book('b23', 'u12', 'Base de données', 'Georges Gardarin', 'Informatique', true, 'Modèle relationnel, SQL et normalisation.', '9782212132378'),
  book('b24', 'u12', 'Polycopié Java', 'Équipe pédagogique EMSI', 'Polycopié', true, 'Support de cours Java : POO, collections, exceptions.'),
  book('b25', 'u13', 'Algèbre linéaire', 'Joseph Grifone', 'Mathématiques', false, 'Espaces vectoriels et matrices.', '9782705615777'),
  book('b26', 'u13', 'Les Misérables', 'Victor Hugo', 'Roman', true, 'Édition abrégée, tome 1.', '9782253096332'),
  book('b27', 'u14', 'Réseaux informatiques', 'Andrew Tanenbaum', 'Informatique', true, 'Fondamentaux des réseaux, couches TCP/IP.', '9782744075105'),
  book('b28', 'u14', 'Polycopié Algorithmique', 'Équipe pédagogique EMSI', 'Polycopié', true, "TD et corrigés d'algorithmique, semestre 1."),
  book('b29', 'u15', 'Anglais des affaires', 'Michael McCarthy', 'Langues', false, 'Business vocabulary in use, niveau intermédiaire.', '9780521775316'),
  book('b30', 'u15', 'Le Monde de Sophie', 'Jostein Gaarder', 'Roman', true, "Roman initiatique sur l'histoire de la philosophie.", '9782020550998'),
];

export async function ensureSeed() {
  const version = await getCatalogData(CATALOG_KEYS.seedVersion, 0);
  if (version === SEED_VERSION) {
    return;
  }

  const [savedBooks, savedUsers] = await Promise.all([
    getBooks(),
    getDemoUsers(),
  ]);
  const existingBooks = Array.isArray(savedBooks) ? savedBooks : [];
  const existingUsers = Array.isArray(savedUsers) ? savedUsers : [];
  if (existingBooks.length === 0) {
    await saveBooks(books);
  }
  if (existingUsers.length === 0) {
    await setCatalogData(CATALOG_KEYS.demoUsers, students);
  }
  await setCatalogData(CATALOG_KEYS.seedVersion, SEED_VERSION);
}

// Blind Test : 8 manches, 3 indices de plus en plus précis (données fournies)
export const manches = [
  { id: 1, reponse: "Daft Punk",       acceptes: ["daft punk", "daftpunk"],
    indices: ["Duo de musique électronique originaire de France", "Ils se produisent avec des casques de robots", "Album célèbre : Random Access Memories"] },
  { id: 2, reponse: "Bob Marley",      acceptes: ["bob marley", "marley"],
    indices: ["Chanteur jamaïcain", "Figure mondiale du reggae", "Groupe : The Wailers"] },
  { id: 3, reponse: "Beyoncé",         acceptes: ["beyonce", "beyoncé"],
    indices: ["Chanteuse américaine née au Texas", "A fait partie du groupe Destiny’s Child", "Surnommée « Queen B »"] },
  { id: 4, reponse: "Les Beatles",     acceptes: ["beatles", "les beatles", "the beatles"],
    indices: ["Groupe britannique des années 1960", "Quatre membres, originaires de Liverpool", "Album : Abbey Road"] },
  { id: 5, reponse: "Stromae",         acceptes: ["stromae"],
    indices: ["Artiste belge", "Son nom vient d’un verlan", "Titre célèbre : Alors on danse"] },
  { id: 6, reponse: "Mozart",          acceptes: ["mozart", "wolfgang amadeus mozart"],
    indices: ["Compositeur du XVIIIe siècle", "Enfant prodige autrichien", "Opéra : La Flûte enchantée"] },
  { id: 7, reponse: "Aya Nakamura",    acceptes: ["aya nakamura", "aya"],
    indices: ["Chanteuse française d’origine malienne", "Ses titres sont écoutés dans le monde entier", "Titre : Djadja"] },
  { id: 8, reponse: "Les Rolling Stones", acceptes: ["rolling stones", "les rolling stones", "the rolling stones"],
    indices: ["Groupe de rock britannique formé en 1962", "Chanteur : Mick Jagger", "Langue tirée comme logo"] },
];
export const POINTS_PAR_INDICE = [3, 2, 1];   // 3 points si trouvé au 1er indice, 2 au 2e, 1 au 3e

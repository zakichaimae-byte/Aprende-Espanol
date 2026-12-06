// Vocabulario General: 18 categorías esenciales para la comunicación cotidiana y académica.

export const CATEGORIAS_GENERAL = [
  'Saludos y presentaciones',
  'Familia y relaciones',
  'Casa y vida cotidiana',
  'Comida y bebidas',
  'Ropa y accesorios',
  'Colores y números',
  'Profesiones y estudios',
  'Viajes y turismo',
  'Transporte',
  'Hotel y restaurante',
  'Ciudad y lugares',
  'Salud y cuerpo',
  'Naturaleza y medio ambiente',
  'Tecnología e informática',
  'Sentimientos y emociones',
  'Compras y dinero',
  'Tiempo y clima',
  'Cultura y tradiciones',
]

const P = (id, es, fr, categoria, nivel, pronunciacion, ejemplo, ejemploFr, tags) => ({
  id,
  es,
  fr,
  categoria,
  dominio: 'general',
  nivel,
  pronunciacion,
  ejemplo,
  ejemploFr,
  tags,
})

export const VOCABULARIO_GENERAL = [
  // 1. Saludos y presentaciones
  P('gen-01', '¡Mucho gusto!', 'Enchanté(e) !', 'Saludos y presentaciones', 'A1', '[mú-cho gús-to]', 'Hola, me llamo Clara. — ¡Mucho gusto!', 'Bonjour, je m’appelle Clara. — Enchanté !', ['saludo', 'cortesía']),
  P('gen-02', '¿Cómo te llamas?', 'Comment t’appelles-tu ?', 'Saludos y presentaciones', 'A1', '[kó-mo te yá-mas]', '¿Cómo te llamas y de dónde eres?', 'Comment t’appelles-tu et d’où viens-tu ?', ['presentación', 'pregunta']),
  P('gen-03', 'Hasta luego', 'À tout à l’heure / Au revoir', 'Saludos y presentaciones', 'A1', '[ás-ta lué-go]', 'Gracias por tu ayuda, ¡hasta luego!', 'Merci pour ton aide, à tout à l’heure !', ['despedida', 'cotidiano']),
  P('gen-04', 'Bienvenido / Bienvenida', 'Bienvenue', 'Saludos y presentaciones', 'A1', '[bien-be-ní-do]', '¡Bienvenida a nuestra escuela de español!', 'Bienvenue dans notre école d’espagnol !', ['acogida', 'cortesía']),

  // 2. Familia y relaciones
  P('gen-05', 'los padres', 'les parents', 'Familia y relaciones', 'A1', '[los pá-dres]', 'Mis padres viven en una ciudad tranquila.', 'Mes parents vivent dans une ville tranquille.', ['familia', 'hogar']),
  P('gen-06', 'el hermano / la hermana', 'le frère / la sœur', 'Familia y relaciones', 'A1', '[er-má-no / er-má-na]', 'Mi hermana estudia medicina en Madrid.', 'Ma sœur étudie la médecine à Madrid.', ['familia', 'hermanos']),
  P('gen-07', 'los abuelos', 'les grands-parents', 'Familia y relaciones', 'A1', '[los a-bué-los]', 'Comemos en casa de mis abuelos cada domingo.', 'Nous mangeons chez mes grands-parents chaque dimanche.', ['familia', 'generaciones']),
  P('gen-08', 'el compañero de piso', 'le colocataire', 'Familia y relaciones', 'A2', '[kom-pa-ñé-ro]', 'Mi compañero de piso cocina muy bien.', 'Mon colocataire cuisine très bien.', ['amistad', 'vivienda']),

  // 3. Casa y vida cotidiana
  P('gen-09', 'la cocina', 'la cuisine', 'Casa y vida cotidiana', 'A1', '[ko-thí-na]', 'Preparamos el desayuno juntos en la cocina.', 'Nous préparons le petit-déjeuner ensemble dans la cuisine.', ['casa', 'hogar']),
  P('gen-10', 'el dormitorio', 'la chambre à coucher', 'Casa y vida cotidiana', 'A1', '[dor-mi-tó-rio]', 'El dormitorio tiene una ventana luminosa.', 'La chambre a une fenêtre lumineuse.', ['casa', 'descanso']),
  P('gen-11', 'madrugar', 'se lever tôt', 'Casa y vida cotidiana', 'B1', '[ma-dru-gár]', 'Tengo que madrugar para ir a la universidad.', 'Je dois me lever tôt pour aller à l’université.', ['rutina', 'verbo']),
  P('gen-12', 'ordenar la habitación', 'ranger la chambre', 'Casa y vida cotidiana', 'A2', '[or-de-nár]', 'Los sábados suelo ordenar la habitación y leer.', 'Le samedi, j’ai l’habitude de ranger la chambre et de lire.', ['rutina', 'hogar']),

  // 4. Comida y bebidas
  P('gen-13', 'el desayuno', 'le petit-déjeuner', 'Comida y bebidas', 'A1', '[de-sa-yú-no]', 'Tomo café con tostadas en el desayuno.', 'Je prends du café avec des tartines au petit-déjeuner.', ['comida', 'mañana']),
  P('gen-14', 'la verdura', 'les légumes', 'Comida y bebidas', 'A1', '[ber-dú-ra]', 'Compramos fruta y verdura fresca en el mercado.', 'Nous achetons des fruits et légumes frais au marché.', ['alimentación', 'salud']),
  P('gen-15', 'el agua con gas', 'l’eau gazeuse', 'Comida y bebidas', 'A1', '[á-gua kon gas]', '¿Me trae una botella de agua con gas, por favor?', 'Pouvez-vous m’apporter une bouteille d’eau gazeuse, s’il vous plaît ?', ['bebida', 'restaurante']),
  P('gen-16', 'la receta', 'la recette', 'Comida y bebidas', 'A2', '[re-thé-ta]', 'Esta receta de tortilla española es muy fácil.', 'Cette recette de tortilla espagnole est très facile.', ['cocina', 'gastronomía']),

  // 5. Ropa y accesorios
  P('gen-17', 'la chaqueta', 'la veste', 'Ropa y accesorios', 'A1', '[cha-ké-ta]', 'Lleva una chaqueta porque refresca por la noche.', 'Prends une veste parce qu’il fait frais le soir.', ['ropa', 'otoño']),
  P('gen-18', 'los zapatos', 'les chaussures', 'Ropa y accesorios', 'A1', '[tha-pá-tos]', 'Necesito zapatos cómodos para caminar todo el día.', 'J’ai besoin de chaussures confortables pour marcher toute la journée.', ['calzado', 'viaje']),
  P('gen-19', 'las gafas de sol', 'les lunettes de soleil', 'Ropa y accesorios', 'A2', '[gá-fas de sol]', 'En verano siempre llevo gafas de sol en la mochila.', 'En été, je garde toujours des lunettes de soleil dans mon sac.', ['accesorios', 'verano']),
  P('gen-20', 'el abrigo', 'le manteau', 'Ropa y accesorios', 'A1', '[a-brí-go]', 'Guarda el abrigo en el armario de la entrada.', 'Range le manteau dans le placard de l’entrée.', ['ropa', 'invierno']),

  // 6. Colores y números
  P('gen-21', 'azul marino', 'bleu marine', 'Colores y números', 'A1', '[a-thúl ma-rí-no]', 'Elegí una maleta de color azul marino.', 'J’ai choisi une valise de couleur bleu marine.', ['color', 'descripción']),
  P('gen-22', 'amarillo / rojo', 'jaune / rouge', 'Colores y números', 'A1', '[a-ma-rí-yo / ró-ho]', 'Las flores amarillas y rojas alegran el patio.', 'Les fleurs jaunes et rouges égayent le patio.', ['color', 'básico']),
  P('gen-23', 'quinientos', 'cinq cents', 'Colores y números', 'A2', '[ki-nién-tos]', 'La biblioteca recibió quinientos libros nuevos.', 'La bibliothèque a reçu cinq cents nouveaux livres.', ['número', 'cantidad']),
  P('gen-24', 'el primer piso', 'le premier étage', 'Colores y números', 'A1', '[pri-mér pí-so]', 'La sala de idiomas está en el primer piso.', 'La salle de langues est au premier étage.', ['ordinal', 'ubicación']),

  // 7. Profesiones y estudios
  P('gen-25', 'el profesor / la profesora', 'le professeur / la professeure', 'Profesiones y estudios', 'A1', '[pro-fe-sór]', 'Nuestra profesora explica la gramática con claridad.', 'Notre professeure explique la grammaire avec clarté.', ['educación', 'trabajo']),
  P('gen-26', 'el estudiante', 'l’étudiant(e)', 'Profesiones y estudios', 'A1', '[es-tu-dián-te]', 'Cada estudiante practica con diálogos reales.', 'Chaque étudiant pratique avec des dialogues réels.', ['estudios', 'universidad']),
  P('gen-27', 'la entrevista de trabajo', 'l’entretien d’embauche', 'Profesiones y estudios', 'B1', '[en-tre-bís-ta]', 'Preparó su entrevista de trabajo en español.', 'Elle a préparé son entretien d’embauche en espagnol.', ['empleo', 'profesional']),
  P('gen-28', 'la asignatura', 'la matière scolaire / universitaire', 'Profesiones y estudios', 'A2', '[a-sig-na-tú-ra]', 'La lingüística aplicada es mi asignatura favorita.', 'La linguistique appliquée est ma matière préférée.', ['universidad', 'curso']),

  // 8. Viajes y turismo
  P('gen-29', 'la maleta', 'la valise', 'Viajes y turismo', 'A1', '[ma-lé-ta]', 'Hago la maleta antes de salir hacia el aeropuerto.', 'Je fais ma valise avant de partir pour l’aéroport.', ['equipaje', 'viaje']),
  P('gen-30', 'el pasaporte', 'le passeport', 'Viajes y turismo', 'A1', '[pa-sa-pór-te]', 'Comprueba la fecha de validez de tu pasaporte.', 'Vérifie la date de validité de ton passeport.', ['documentos', 'frontera']),
  P('gen-31', 'hacer turismo', 'faire du tourisme / visiter', 'Viajes y turismo', 'A2', '[a-thér tu-rís-mo]', 'Nos encanta hacer turismo cultural a pie.', 'Nous adorons faire du tourisme culturel à pied.', ['viaje', 'cultura']),
  P('gen-32', 'la oficina de turismo', 'l’office de tourisme', 'Viajes y turismo', 'A2', '[o-fi-thí-na]', 'Pedimos un mapa gratuito en la oficina de turismo.', 'Nous avons demandé un plan gratuit à l’office de tourisme.', ['información', 'ciudad']),

  // 9. Transporte
  P('gen-33', 'la estación de tren', 'la gare', 'Transporte', 'A1', '[es-ta-thión]', 'La estación de tren está a diez minutos andando.', 'La gare est à dix minutes à pied.', ['tren', 'ciudad']),
  P('gen-34', 'el billete de ida y vuelta', 'le billet aller-retour', 'Transporte', 'A2', '[bi-yé-te]', 'Prefiero comprar un billete de ida y vuelta.', 'Je préfère acheter un billet aller-retour.', ['transporte', 'compra']),
  P('gen-35', 'el andén', 'le quai (de gare/métro)', 'Transporte', 'B1', '[an-dén]', 'El tren hacia Córdoba sale del andén número cuatro.', 'Le train pour Cordoue part du quai numéro quatre.', ['ferrocarril', 'viaje']),
  P('gen-36', 'perder el autobús', 'rater le bus', 'Transporte', 'A2', '[per-dér]', 'Si salimos tarde, vamos a perder el autobús.', 'Si nous partons tard, nous allons rater le bus.', ['autobús', 'cotidiano']),

  // 10. Hotel y restaurante
  P('gen-37', 'la habitación doble', 'la chambre double', 'Hotel y restaurante', 'A1', '[a-bi-ta-thión]', 'Reservamos una habitación doble con vistas al mar.', 'Nous avons réservé une chambre double avec vue sur mer.', ['hotel', 'reserva']),
  P('gen-38', 'la cuenta, por favor', 'l’addition, s’il vous plaît', 'Hotel y restaurante', 'A1', '[kuén-ta]', 'Camarero, ¿nos trae la cuenta, por favor?', 'Serveur, pouvez-vous nous apporter l’addition, s’il vous plaît ?', ['restaurante', 'pago']),
  P('gen-39', 'el menú del día', 'le menu du jour', 'Hotel y restaurante', 'A2', '[me-nú]', 'El menú del día incluye primer plato, segundo y postre.', 'Le menu du jour inclut entrée, plat principal et dessert.', ['gastronomía', 'almuerzo']),
  P('gen-40', 'dejar propina', 'laisser un pourboire', 'Hotel y restaurante', 'B1', '[pro-pí-na]', 'El servicio fue excelente y decidimos dejar propina.', 'Le service était excellent et nous avons décidé de laisser un pourboire.', ['restaurante', 'costumbres']),

  // 11. Ciudad y lugares
  P('gen-41', 'la plaza mayor', 'la grand-place', 'Ciudad y lugares', 'A1', '[plá-tha ma-yór]', 'Quedamos a las cinco en la plaza mayor.', 'Nous nous retrouvons à cinq heures sur la grand-place.', ['ciudad', 'encuentro']),
  P('gen-42', 'la librería', 'la librairie', 'Ciudad y lugares', 'A1', '[li-bre-rí-a]', 'Compré una novela en español en la librería del barrio.', 'J’ai acheté un roman en espagnol dans la librairie du quartier.', ['comercio', 'lectura']),
  P('gen-43', 'girar a la derecha', 'tourner à droite', 'Ciudad y lugares', 'A1', '[hi-rár]', 'Siga todo recto y gire a la derecha en el semáforo.', 'Continuez tout droit et tournez à droite au feu.', ['orientación', 'direcciones']),
  P('gen-44', 'el ayuntamiento', 'la mairie / l’hôtel de ville', 'Ciudad y lugares', 'B1', '[a-yun-ta-mién-to]', 'El edificio del ayuntamiento data del siglo dieciocho.', 'Le bâtiment de la mairie date du XVIIIe siècle.', ['urbanismo', 'patrimonio']),

  // 12. Salud y cuerpo
  P('gen-45', 'la cabeza', 'la tête', 'Salud y cuerpo', 'A1', '[ka-bé-tha]', 'Hoy me duele un poco la cabeza.', 'Aujourd’hui, j’ai un peu mal à la tête.', ['cuerpo', 'salud']),
  P('gen-46', 'la farmacia', 'la pharmacie', 'Salud y cuerpo', 'A1', '[far-má-thia]', 'Hay una farmacia de guardia abierta toda la noche.', 'Il y a une pharmacie de garde ouverte toute la nuit.', ['medicina', 'servicio']),
  P('gen-47', 'tener fiebre', 'avoir de la fièvre', 'Salud y cuerpo', 'A2', '[te-nér fié-bre]', 'Si tienes fiebre, descansa y bebe mucha agua.', 'Si tu as de la fièvre, repose-toi et bois beaucoup d’eau.', ['síntoma', 'cuidado']),
  P('gen-48', 'pedir cita médica', 'prendre rendez-vous chez le médecin', 'Salud y cuerpo', 'B1', '[pe-dír thí-ta]', 'Llamé al centro de salud para pedir cita médica.', 'J’ai appelé le centre de santé pour prendre un rendez-vous médical.', ['médico', 'gestión']),

  // 13. Naturaleza y medio ambiente
  P('gen-49', 'la montaña', 'la montagne', 'Naturaleza y medio ambiente', 'A1', '[mon-tá-ña]', 'En otoño caminamos por senderos de montaña.', 'En automne, nous marchons sur des sentiers de montagne.', ['paisaje', 'aire libre']),
  P('gen-50', 'reciclar', 'recycler', 'Naturaleza y medio ambiente', 'A2', '[re-thi-klár]', 'Es fundamental reciclar el vidrio, el papel y el plástico.', 'Il est essentiel de recycler le verre, le papier et le plastique.', ['ecología', 'sostenibilidad']),
  P('gen-51', 'la biodiversidad', 'la biodiversité', 'Naturaleza y medio ambiente', 'B1', '[bio-di-ber-si-dád]', 'Costa Rica protege con esmero su biodiversidad.', 'Le Costa Rica protège avec soin sa biodiversité.', ['naturaleza', 'planeta']),
  P('gen-52', 'las energías renovables', 'les énergies renouvelables', 'Naturaleza y medio ambiente', 'B2', '[re-no-bá-bles]', 'La energía solar impulsa la transición ecológica.', 'L’énergie solaire stimule la transition écologique.', ['clima', 'innovación']),

  // 14. Tecnología e informática
  P('gen-53', 'el ordenador / la computadora', 'l’ordinateur', 'Tecnología e informática', 'A1', '[or-de-na-dór]', 'Trabajo con el ordenador en la biblioteca.', 'Je travaille sur l’ordinateur à la bibliothèque.', ['informática', 'regionalismo']),
  P('gen-54', 'la contraseña', 'le mot de passe', 'Tecnología e informática', 'A2', '[kon-tra-sé-ña]', 'Cambia tu contraseña con regularidad para mayor seguridad.', 'Change ton mot de passe régulièrement pour plus de sécurité.', ['internet', 'seguridad']),
  P('gen-55', 'descargar un archivo', 'télécharger un fichier', 'Tecnología e informática', 'B1', '[des-kar-gár]', 'Puedes descargar la guía práctica en formato PDF.', 'Tu peux télécharger le guide pratique au format PDF.', ['digital', 'uso']),
  P('gen-56', 'compartir la pantalla', 'partager l’écran', 'Tecnología e informática', 'B1', '[kom-par-tír]', 'En la videollamada voy a compartir la pantalla.', 'Pendant l’appel vidéo, je vais partager mon écran.', ['reunión', 'trabajo remoto']),

  // 15. Sentimientos y emociones
  P('gen-57', 'contento / contenta', 'content(e)', 'Sentimientos y emociones', 'A1', '[kon-tén-to]', 'Estoy muy contenta con mi progreso en español.', 'Je suis très contente de mes progrès en espagnol.', ['emoción', 'positivo']),
  P('gen-58', 'sorprendido / sorprendida', 'surpris(e)', 'Sentimientos y emociones', 'A2', '[sor-pren-dí-do]', 'Nos quedamos sorprendidos por la belleza de Granada.', 'Nous sommes restés surpris par la beauté de Grenade.', ['sentimiento', 'reacción']),
  P('gen-59', 'tener confianza', 'avoir confiance', 'Sentimientos y emociones', 'B1', '[kon-fián-tha]', 'Practicar cada día ayuda a tener más confianza al hablar.', 'Pratiquer chaque jour aide à avoir plus confiance à l’oral.', ['actitud', 'aprendizaje']),
  P('gen-60', 'sentir nostalgia', 'ressentir de la nostalgie', 'Sentimientos y emociones', 'B2', '[nos-tál-hia]', 'Al escuchar esa canción siente nostalgia de su tierra.', 'En écoutant cette chanson, il ressent la nostalgie de son pays.', ['emoción', 'cultura']),

  // 16. Compras y dinero
  P('gen-61', '¿Cuánto cuesta?', 'Combien ça coûte ?', 'Compras y dinero', 'A1', '[kuán-to kués-ta]', 'Perdone, ¿cuánto cuesta este diccionario?', 'Excusez-moi, combien coûte ce dictionnaire ?', ['tienda', 'precio']),
  P('gen-62', 'pagar con tarjeta', 'payer par carte', 'Compras y dinero', 'A1', '[tar-hé-ta]', '¿Puedo pagar con tarjeta o solo en efectivo?', 'Puis-je payer par carte ou seulement en espèces ?', ['pago', 'comercio']),
  P('gen-63', 'el recibo / el tique', 'le ticket de caisse / reçu', 'Compras y dinero', 'A2', '[re-thí-bo]', 'Guarde el recibo por si necesita cambiar la camisa.', 'Gardez le ticket au cas où vous auriez besoin d’échanger la chemise.', ['compra', 'derechos']),
  P('gen-64', 'las rebajas', 'les soldes', 'Compras y dinero', 'B1', '[re-bá-has]', 'En enero empiezan las rebajas de invierno en España.', 'En janvier commencent les soldes d’hiver en Espagne.', ['moda', 'descuento']),

  // 17. Tiempo y clima
  P('gen-65', 'hace buen tiempo', 'il fait beau', 'Tiempo y clima', 'A1', '[á-the buén tiém-po]', 'Hoy hace buen tiempo y brilla el sol.', 'Aujourd’hui il fait beau et le soleil brille.', ['clima', 'conversación']),
  P('gen-66', 'llover', 'pleuvoir', 'Tiempo y clima', 'A2', '[yo-bér]', 'Lleva un paraguas porque va a llover por la tarde.', 'Prends un parapluie car il va pleuvoir cet après-midi.', ['lluvia', 'verbo']),
  P('gen-67', 'el pronóstico del tiempo', 'la météo / les prévisions', 'Tiempo y clima', 'B1', '[pro-nós-ti-ko]', 'Consultamos el pronóstico del tiempo antes de la excursión.', 'Nous consultons la météo avant l’excursion.', ['previsión', 'viaje']),
  P('gen-68', 'refrescar', 'rafraîchir (température)', 'Tiempo y clima', 'B1', '[re-fres-kár]', 'En la montaña suele refrescar al caer la tarde.', 'À la montagne, il fait souvent plus frais en fin d’après-midi.', ['temperatura', 'verbo']),

  // 18. Cultura y tradiciones
  P('gen-69', 'la gastronomía', 'la gastronomie', 'Cultura y tradiciones', 'A2', '[gas-tro-no-mí-a]', 'La gastronomía peruana combina sabores andinos y costeros.', 'La gastronomie péruvienne combine saveurs andines et côtières.', ['cocina', 'identidad']),
  P('gen-70', 'el patrimonio cultural', 'le patrimoine culturel', 'Cultura y tradiciones', 'B1', '[pa-tri-mó-nio]', 'Cartagena de Indias conserva un valioso patrimonio cultural.', 'Carthagène des Indes conserve un précieux patrimoine culturel.', ['historia', 'UNESCO']),
  P('gen-71', 'la sobremesa', 'le moment de discussion après le repas', 'Cultura y tradiciones', 'B2', '[so-bre-mé-sa]', 'En España, la sobremesa es un momento esencial de convivencia.', 'En Espagne, la sobremesa est un moment essentiel de convivialité.', ['costumbre', 'sociedad']),
  P('gen-72', 'celebrar una fiesta', 'célébrer une fête', 'Cultura y tradiciones', 'A2', '[the-le-brár]', 'En noviembre celebran tradiciones llenas de música y color.', 'En novembre, ils célèbrent des traditions pleines de musique et de couleur.', ['festival', 'tradición']),
]

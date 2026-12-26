export const base = 'https://driss-xauusd.vercel.app';
export const phone = '+212614660292';
export const courses = [
  {
    id:'piano', title:'Piano', price:300,
    alt:'Mains sur les touches d’un piano acoustique',
    lead:'Jouez une première mélodie puis apprenez à l’accompagner de la main gauche.',
    intro:'Vous avez un piano ou un clavier à la maison ? À Casablanca, je vous accompagne sur votre propre instrument. On part d’un morceau que vous aimez pour travailler le rythme, le toucher et la coordination.',
    meta:'Cours particuliers de piano chez vous à Casablanca, 300 DH/h. Travail des deux mains, lecture et accompagnement sur votre piano ou clavier. Réservation WhatsApp.',
    lessons:[
      ['Prendre ses repères','On règle la hauteur du siège, puis on retrouve les notes sur le clavier grâce aux groupes de deux et trois touches noires.'],
      ['Mettre les mains ensemble','On joue une courte phrase de la main droite. La main gauche installe une pulsation simple, puis les deux mains se rejoignent à tempo lent.'],
      ['Donner vie au morceau','On choisit le doigté, les nuances et les respirations qui rendent la mélodie plus expressive.']
    ], tip:'Précisez dans votre message si vous jouez sur un piano acoustique ou sur un clavier numérique, et quel morceau vous aimeriez apprendre.'
  },
  {
    id:'guitare', title:'Guitare', price:300,
    alt:'Main jouant les cordes d’une guitare acoustique',
    lead:'Enchaînez vos premiers accords et trouvez le rythme d’une chanson que vous aimez.',
    intro:'Chez vous à Casablanca, on travaille à partir d’une chanson de votre choix. Selon votre niveau, je vous aide à faire sonner chaque corde, à changer d’accord sans rompre le tempo ou à construire un accompagnement en arpèges.',
    meta:'Cours de guitare à domicile à Casablanca à 300 DH/h. Accords, arpèges et accompagnement sur vos chansons préférées. Contactez Driss Art sur WhatsApp.',
    lessons:[
      ['Accorder et placer les mains','On accorde la guitare et on cherche une position confortable pour obtenir un son net sans crisper le poignet.'],
      ['Changer d’accord','On repère les doigts qui peuvent rester en place entre deux accords. On répète la transition sur une pulsation régulière.'],
      ['Accompagner une chanson','On décompose le mouvement de la main droite puis on l’adapte au refrain que vous voulez jouer.']
    ], tip:'Indiquez si vous avez une guitare classique, folk ou électrique, et envoyez le titre d’une chanson qui vous motive.'
  },
  {
    id:'violon', title:'Violon', price:300,
    alt:'Violoniste guidant son archet sur les cordes',
    lead:'Travaillez la tenue de l’archet, la justesse et le son, phrase par phrase.',
    intro:'J’enseigne le violon à domicile à Casablanca. On avance par phrases courtes, en prenant le temps d’écouter la qualité du son, de poser les doigts avec précision et de trouver un geste d’archet souple.',
    meta:'Cours particuliers de violon à domicile à Casablanca, 300 DH/h. Travail de l’archet, de l’oreille et de la justesse. Demandez un créneau avec Driss sur WhatsApp.',
    lessons:[
      ['Installer le violon','On ajuste la position du violon et la tenue de l’archet pour libérer les épaules et garder les doigts souples.'],
      ['Trouver un son régulier','Sur les cordes à vide, on varie la vitesse et le point de contact de l’archet pour écouter ce qui change.'],
      ['Travailler la justesse','On compare les notes jouées à un son de référence avant de les intégrer dans une petite mélodie.']
    ], tip:'Indiquez votre expérience et si vous disposez déjà d’un violon et d’un archet. On pourra préciser le matériel avant le rendez-vous.'
  },
  {
    id:'dessin', title:'Dessin', price:500,
    alt:'Étude au crayon d’un œil sur papier blanc',
    lead:'Du premier trait au portrait, apprenez à observer les proportions, les ombres et les volumes.',
    intro:'Je vous retrouve chez vous à Casablanca pour dessiner à partir d’un objet ou d’une photo. On apprend à regarder les formes avant de travailler les détails, avec des exercices adaptés à vos dessins et à vos envies.',
    meta:'Cours de dessin à domicile à Casablanca avec Driss Art, 500 DH/h. Dessin d’observation, visage, proportions et ombrage au crayon. Réservation sur WhatsApp.',
    lessons:[
      ['Construire le sujet','On réduit le modèle à quelques formes simples. Les axes et les espaces entre les formes aident à corriger les proportions.'],
      ['Placer la lumière','On prépare une petite gamme de gris au crayon, puis on pose les ombres principales pour faire ressortir les volumes.'],
      ['Affiner un portrait','On observe le contour des yeux, la direction du regard et les bords de chaque ombre pour garder la ressemblance.']
    ], tip:'Si vous avez un carnet de croquis ou une photo que vous aimeriez dessiner, indiquez-le dans votre demande. On précise ensemble le matériel à prévoir.'
  }
].map(c=>({...c,url:'/cours-'+c.id+'-domicile-casablanca'}));

export const works=[
  {id:'portrait', title:'Portrait individuel',alt:'Exemple de portrait au graphite d’une femme au foulard',subject:'un portrait individuel au crayon'},
  {id:'couple',title:'Portrait de couple',alt:'Exemple de portrait d’un couple dessiné au crayon',subject:'un portrait de couple'},
  {id:'famille',title:'Portrait de famille',alt:'Illustration au crayon d’une mère et de son enfant',subject:'un portrait de famille'},
  {id:'tableau',title:'Tableau sur mesure',alt:'Exemple de tableau coloré du littoral de Casablanca',subject:'un tableau personnalisé'}
];
export const galleryUrl='/portraits-tableaux-casablanca';
export const faq=[
 ['Comment réserver un cours à Casablanca ?', 'Choisissez la discipline, puis indiquez votre quartier et vos disponibilités sur WhatsApp. Je vous réponds pour convenir d’une date et d’une heure. Le rendez-vous est confirmé après notre échange.'],
 ['Combien coûte une heure de cours à domicile ?', 'Le pack musique est à 300 DH par heure pour l’instrument de votre choix : piano, guitare ou violon. Le cours de dessin est à 500 DH de l’heure.'],
 ['Puis-je commencer sans expérience ?', 'Oui. Indiquez-moi simplement que vous débutez et ce que vous aimeriez apprendre. On commence par les gestes de base, puis on avance à votre rythme.'],
 ['Quel matériel faut-il prévoir ?', 'Dites-moi quel instrument ou matériel de dessin vous avez chez vous. Avant la séance, je vous précise ce qu’il faut préparer en fonction du cours.'],
 ['Comment commander un portrait ou un tableau ?', 'Sélectionnez un exemple dans la galerie et envoyez votre demande sur WhatsApp avec le format souhaité. Pour un portrait, ajoutez vos photos dans la conversation. Je vous propose un prix et un délai avant confirmation.']
];

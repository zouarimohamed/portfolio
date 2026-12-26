# Mohamed Zouari | Portfolio multipage

Portfolio personnel de **Mohamed Zouari**, étudiant en génie logiciel, passionné par l'intelligence artificielle, les LLMs et le développement Full Stack.

Ce site présente mon parcours, mes compétences, mes expériences, mes projets, mes certifications et mes activités associatives. Contrairement à la première version, **chaque rubrique possède sa propre page HTML**.

## Fonctionnalités

- Navigation entre **10 pages HTML**.
- Interface responsive avec dégradés violet, blanc et cyan.
- Photo de profil sur la page d'accueil.
- Liens LinkedIn, GitHub et e-mail.
- Certifications consultables et CV téléchargeable.
- Carrousel 3D à **4 faces** dans la page associative (photos `8.jpeg`, `7.jpeg`, `6.jpeg`, `3.jpeg`).
- Quiz interactif de 10 questions.
- Formulaire de contact utilisant FormSubmit.
- Démonstrations vidéo pour certaines expériences.

## Technologies

- HTML5
- CSS3 et animations 3D
- JavaScript natif
- Bootstrap 5 et Bootstrap Icons (chargés via CDN)
- FormSubmit pour le formulaire de contact

## Arborescence

```text
portfolio/
├── index.html                 # Accueil
├── parcours.html              # Parcours académique
├── competences.html           # Compétences techniques
├── experiences.html           # Expériences professionnelles
├── certifications.html        # Certifications et formations
├── projets.html               # Projets personnels
├── associatif.html            # Vie associative et événements
├── quiz.html                  # Quiz interactif
├── contact.html               # Formulaire de contact
├── iit.html                   # Expérience à l'IIT
├── css/
│   └── style.css
├── js/
│   ├── quiz.js
│   ├── contact.js
│   └── demo.js
├── images/                    # À copier depuis le projet d'origine
│   ├── mohamed.jpeg
│   ├── 3.jpeg
│   ├── 6.jpeg
│   ├── 7.jpeg
│   └── 8.jpeg
├── certifications/            # Images et PDF des certificats
├── documents/
│   └── CV_Mohamed_Zouari.pdf
├── demos/
│   ├── edumatch.mp4
│   └── timesheet.mp4
└── README.md
```

> **Important :** les dossiers `images/`, `certifications/`, `documents/` et `demos/` doivent être copiés depuis le projet d'origine. Ils ne sont pas inclus dans l'archive du site multipage. Les noms et extensions doivent correspondre exactement aux chemins utilisés dans le HTML.

## Installation et lancement

1. Télécharger ou cloner ce dépôt :

   ```bash
   git clone https://github.com/zouarimohamed/portfolio.git
   cd portfolio
   ```

   Si le dépôt porte un autre nom, adapter l'URL et le dossier.

2. Ajouter les dossiers de médias manquants à la racine du projet.
3. Ouvrir le dossier dans **Visual Studio Code**.
4. Installer l'extension **Live Server** (Ritwick Dey).
5. Faire un clic droit sur `index.html`, puis sélectionner **Open with Live Server**.
6. Naviguer entre les pages grâce au menu supérieur.

Aucun `npm install` ni `npm start` n'est nécessaire.

## Vérification des médias

Si une image ne s'affiche pas, vérifier son chemin et son extension. Par exemple, depuis `certifications.html` :

```html
<img src="certifications/IEEEXTREME.jpeg" alt="Certificat IEEEXTREME">
```

Le fichier doit exister à `portfolio/certifications/IEEEXTREME.jpeg`.

La photo de la page d'accueil doit être enregistrée sous `images/mohamed.jpeg`.

## Déploiement avec GitHub Pages

1. Envoyer tous les fichiers et les dossiers de médias nécessaires sur GitHub.
2. Ouvrir **Settings > Pages** dans le dépôt.
3. Choisir **Deploy from a branch**, puis `main` et `/ (root)`.
4. Enregistrer et attendre la fin du déploiement.

Si le dépôt s'appelle `portfolio`, l'adresse prévue est :

`https://zouarimohamed.github.io/portfolio/`

Cette adresse ne fonctionnera qu'après publication réussie.

## Contact

- **GitHub :** https://github.com/zouarimohamed
- **LinkedIn :** https://www.linkedin.com/in/mohamed-zouari-661898323/
- **E-mail :** mohamedzouari427@gmail.com

---

**Auteur : Mohamed Zouari**  
Portfolio universitaire | Génie logiciel, intelligence artificielle et développement web.

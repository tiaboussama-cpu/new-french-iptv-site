# Meilleur IPTV — meilleuriptvtv.live

Site vitrine statique en français pour un abonnement IPTV premium.
Construit à la main (HTML/CSS/JS), sans générateur : chaque page est un fichier
HTML autonome avec un en-tête et un pied de page communs.

## Marque et domaine

- **Marque :** Meilleur IPTV
- **Domaine :** meilleuriptvtv.live
- **E-mail de contact :** contact@meilleuriptvtv.live — ⚠️ valeur à confirmer
  (utilisée dans le pied de page et les pages légales).
- **WhatsApp :** +212 727 866 871 (tous les boutons, messages pré-remplis en français)
- **Vérification Google Search Console :** non renseignée (à ajouter plus tard si besoin)

## Pages

| Fichier | Page |
|---|---|
| `index.html` | Accueil — mot-clé principal « iptv premium » |
| `installer-iptv.html` | Installation — mot-clé principal « boitier android tv » |
| `liste-chaines-iptv.html` | Chaînes — mot-clé principal « liste chaine iptv » |
| `faq.html` | FAQ — 16 questions dépannage + 10 questions générales (JSON-LD FAQPage, 26 questions) |
| `blog.html` | Blog — structure seule, aucune article, 3 cartes « Bientôt » |
| `conditions-generales.html` | Conditions générales de vente |
| `confidentialite.html` | Politique de confidentialité |
| `remboursement.html` | Politique de remboursement |
| `cookies.html` | Politique des cookies |
| `404.html` | Page introuvable |
| `sitemap.xml` / `robots.txt` / `CNAME` | SEO et domaine personnalisé |
| `style.css` | Thème bleu : bleu marine #0A2540, bleu vif #2563EB, bleu-gris clair #EFF6FF |
| `main.js` | Menu mobile, FAQ (une question ouverte à la fois), liens WhatsApp (data-wa), fermeture du bandeau |
| `favicon.svg` | Logo bleu marine / bleu vif |

Pas de page À propos, pas de page Contact (le contact est dans le pied de page).
Aucune image copiée : dégradés CSS et SVG en ligne uniquement. Aucun lien M3U,
aucun nom de concurrent, aucun faux avis.

## Tarifs (ne pas modifier sans demander)

1 mois 12 € · 3 mois 25 € (−31 %, ≈ 8,33 €/mois) · 6 mois 30 € · 12 mois 60 € (5 €/mois).
32 000+ chaînes, 220 000+ films et séries, 4K, essai gratuit 24 h, carte via Stripe
uniquement (pas de PayPal), 1 abonnement = 1 connexion, pas de renouvellement automatique.

## Aperçu local

```bash
cd ~/workspace/new-french-iptv-site
python3 -m http.server 8000
# ouvrir http://localhost:8000/
```

## Déploiement (GitHub Pages)

1. Pousser ce dossier dans le dépôt `tiaboussama-cpu/new-french-iptv-site` (branche `main`).
2. GitHub → Settings → Pages → déployer depuis la branche `main`.
3. Pointer le domaine `meilleuriptvtv.live` vers GitHub Pages dans Namecheap
   (le fichier `CNAME` contient déjà le domaine ; ajouter les enregistrements A
   de GitHub Pages pour le domaine apex, plus un CNAME `www` si besoin).
4. Soumettre `https://meilleuriptvtv.live/sitemap.xml` dans Google Search Console.

## Prochains articles de blog (mots-clés, volume / KD)

1. code iptv — 4 400 / KD20
2. atlas iptv — 1 900 / KD25
3. lecteur iptv — 1 000 / KD29
4. tvnado — 590 / KD29
5. iptv freebox — 480 / KD12
6. lecteur iptv gratuit — 480 / KD21
7. pi player iptv — 480 / KD30
8. iptv netflix — 390 / KD25
9. iptv streame — 390 / KD28
10. iptv ne fonctionne plus — (question déjà couverte dans la FAQ)

## Note de construction

Le site devait au départ reprendre le générateur du site de référence
(`itv-tst-`), mais le contenu de ce dépôt a échoué à un contrôle de risque
d'exécution du système : la copie et l'exécution de son code n'étaient pas
autorisées sans approbation explicite. Le site a donc été écrit à la main,
page par page, en suivant le cahier des charges — ce qui correspond aussi à
la demande d'un site complètement différent, et non d'une copie.

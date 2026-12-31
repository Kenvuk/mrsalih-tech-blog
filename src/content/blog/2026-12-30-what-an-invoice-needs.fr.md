---
title: "Ce qu'une facture en règle doit vraiment contenir, et comment la créer sans compte"
description: "Nom et adresse des deux parties, numéro unique, dates, lignes détaillées avec quantité et prix, taxe et total. Puis la ligne que les outils brouillent : un PDF sans filigrane ni inscription."
pubDate: 2026-12-30
category: Business
tags: ["Invoice", "Freelance", "PDF", "Tools"]
heroImage: 
heroAlt: "Facture en règle : mentions obligatoires, calcul des totaux et export PDF sans compte"
author: "Mr Salih"
generator: n8n
lang: "fr"
translationKey: "2026-12-30-what-an-invoice-needs"
tldr:
  - "Une facture comporte l'émetteur, le destinataire, un numéro unique, la date d'émission et d'échéance, les quantités détaillées, les prix unitaires, la taxe et le total."
  - "La taxe s'applique au sous-total remisé ; affichez-la sur sa propre ligne si vous êtes assujetti à la TVA."
  - "Numérotez les factures dans une seule séquence, sans trou : les auditeurs l'exigent."
  - "Enregistrez en PDF directement depuis la boîte d'impression du navigateur, sans inscription et sans filigrane sur le document."
faq:
  - q: "Comment générer une facture sans payer de logiciel ?"
    a: "Remplissez le générateur de factures de ce site : émetteur, destinataire, numéro, dates, lignes, taxe et remise. L'aperçu se met à jour en direct. Cliquez sur Imprimer / Enregistrer en PDF et choisissez Enregistrer au format PDF dans la boîte d'impression de votre navigateur : gratuit, sans compte, sans filigrane."
  - q: "Que doit obligatoirement contenir une facture valable ?"
    a: "Au minimum : le nom et l'adresse des deux parties, un numéro de facture séquentiel, la date d'émission (et la date d'échéance en cas de délai de paiement), la description, la quantité et le prix unitaire de chaque ligne, le total à payer, ainsi que le montant de la taxe et votre numéro de TVA le cas échéant. Certains pays ajoutent des mentions : vérifiez avec votre comptable la formulation exacte qui s'applique à vous."
  - q: "Comment numéroter les factures ?"
    a: "Une seule séquence qui ne se répète jamais et ne saute jamais : INV-2026-001, 002, 003. Après l'envoi d'une facture, rouvrez l'outil, incrémentez le numéro, modifiez les dates et enregistrez le PDF suivant. Le brouillon conservé dans le navigateur garde le reste de vos informations."
---

Une facture est un document court qui doit survivre au bureau d'un comptable et, parfois, au contrôle d'un inspecteur des impôts. Tout ce qu'elle contient répond à deux questions : qui doit être payé et pour quoi. Bien poser la mise en page dès le départ évite les allers-retours du type « pouvez-vous la refaire avec le numéro de TVA ».

## Les éléments, dans l'ordre

1. **En-tête et numéro.** Le mot Facture, un numéro unique (INV-2026-001), la date d'émission et la date d'échéance. Les numéros doivent suivre une seule séquence, sans trou ni doublon : c'est ainsi que les comptes sont audités.
2. **Émetteur.** Votre nom ou celui de votre studio, l'adresse complète, l'e-mail. Ajoutez votre numéro fiscal (TVA / ICE / SIRET, selon votre pays) si vous en avez un.
3. **Destinataire.** La raison sociale du client, son adresse et, idéalement, un contact pour le service comptabilité.
4. **Le tableau.** Une ligne par élément fourni : description, quantité, prix unitaire, montant. Les lignes doivent rester reconnaissables un an plus tard : « Travaux de design, avril » vaut mieux que « prestations ».
5. **Totaux.** Sous-total des montants de ligne. Si vous accordez une remise, affichez-la sur sa propre ligne en négatif. Puis la taxe sur le sous-total remisé, puis le total général dans la devise, avec deux décimales.
6. **Notes.** Conditions de paiement (paiement à 14 jours), coordonnées bancaires ou lien de paiement, une ligne de remerciement.

## Les calculs que les outils ratent

La taxe obéit à un ordre d'opérations. Appliquez d'abord la remise au sous-total, puis la taxe sur le montant restant, et non la taxe sur le sous-total avant remise. Les quantités peuvent comporter des décimales pour les heures : les montants de ligne doivent donc être arrondis à deux décimales avant la somme, sinon les totaux dérivent de quelques centimes. Le <a href="/tools/invoice-generator/">générateur de factures</a> de ce site calcule en direct les montants de ligne, le sous-total, la remise, la taxe et le total, affiche chaque ligne séparément et propose huit devises (USD, EUR, GBP, MAD, AED, SAR, CAD, AUD).

## Créer le PDF sans compte

Les outils de facturation commerciaux offrent la première facture, puis demandent un abonnement et impriment une mention « made with » sur votre document. L'alternative, c'est le moteur d'impression du navigateur : la page ouvre une vue d'impression épurée de la facture, et la destination « Enregistrer au format PDF » de la boîte d'impression produit un PDF de pleine qualité sur votre disque. Sans filigrane, sans limite de pages, sans compte. Comme le PDF est généré localement, les données de la facture ne transitent jamais par le réseau : l'outil ne conserve le brouillon que dans le localStorage de ce navigateur, si bien que fermer l'onglet ne fait rien perdre et que la facture suivante repart de vos informations enregistrées. Pensez à considérer l'outil comme un simple formulaire : les mentions légales varient selon les pays, vérifiez donc la formulation exacte exigée par votre juridiction.

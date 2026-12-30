---
title: "What a proper invoice actually needs — and how to make one without an account"
description: "Name and address of both sides, a unique number, dates, itemised lines with quantity and price, tax and total. Then the line most tools blur: PDF without a watermark or sign-up."
pubDate: 2026-12-30
category: "Business"
tags: ["Invoice", "Freelance", "PDF", "Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "An invoice needs sender, recipient, unique number, issue and due date, itemised quantities, unit prices, tax and total."
  - "Tax is applied to the discounted subtotal; show it as its own line when you are VAT-registered."
  - "Number invoices in one sequence without gaps — auditors expect it."
  - "Save as PDF straight from the browser print dialog; no sign-up and no watermark on the document."
faq:
  - q: "How do I generate an invoice without paying for software?"
    a: "Fill in the Invoice Generator on this site: from, bill to, number, dates, line items, tax and discount. The preview updates live. Press Print / Save as PDF and choose Save as PDF in your browser's print dialog — free, no account, no watermark."
  - q: "What has to be on a legally valid invoice?"
    a: "At minimum: business name and address of both parties, a sequential invoice number, issue date (and due date if credit terms), description, quantity and unit price of each item, the total to pay, and the tax amount with your VAT number where applicable. Specific countries add mentions — check with your accountant for the exact wording that applies to you."
  - q: "How do I number invoices?"
    a: "One sequence that never repeats and never jumps: INV-2026-001, 002, 003. After sending one, open the tool again, increment the number, change the dates and save it as the next PDF. The draft in the browser keeps the rest of your details."
---

An invoice is a short document that has to survive an accountant's desk and, occasionally, a tax inspector's. Everything on it answers two questions: who is owed the money and what for. Getting the layout right the first time saves the back-and-forth of "can you reissue it with the VAT number".

## The parts, in order

1. **Header and number.** The word Invoice, a unique number (INV-2026-001), the issue date and the due date. Numbers should follow one sequence without gaps or duplicates — that's how books are audited.
2. **From.** Your name or studio name, full address, email. Add your tax number (VAT / ICE / SIRET, whatever your country uses) if you have one.
3. **Bill to.** The client's legal name, address, and ideally a contact for the accounts department.
4. **The table.** One row per thing supplied: description, quantity, unit price, amount. Items should be recognisable a year later — "Design work — April" beats "services".
5. **Totals.** Subtotal of the line amounts. If you give a discount, show it as its own minus line. Then tax on the discounted subtotal, then the grand total in the currency with two decimals.
6. **Notes.** Payment terms (due in 14 days), bank details or a payment link, a thank-you line.

## The arithmetic tools get wrong

Tax has an order of operations. Apply any discount to the subtotal first, then tax to the amount that remains — not tax to the pre-discount subtotal. Quantities can have decimals for hours, so line amounts must be rounded to two decimals before summing, or totals drift by cents. The <a href="/tools/invoice-generator/">Invoice Generator</a> on this site computes line amounts, subtotal, discount, tax and total live, shows each line separately, and lets you pick from eight currencies (USD, EUR, GBP, MAD, AED, SAR, CAD, AUD).

## Making the PDF without an account

Commercial invoice tools give the first invoice free, then ask for a subscription and print a "made with" line on your document. The alternative is the browser's own print engine: the page opens a clean print view of the invoice, and the print dialog's "Save as PDF" destination is a full-quality PDF on your disk. No watermark, no page limit, no account. Because the PDF is produced locally, the invoice data never crosses the network — the tool stores the draft only in this browser's localStorage, so closing the tab loses nothing and the next invoice starts from your saved details. Remember to treat the tool as a form filler: legal mentions vary by country, so check the exact wording your jurisdiction requires.

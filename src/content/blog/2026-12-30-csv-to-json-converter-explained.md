---
title: "CSV to JSON and back: what actually breaks, and how to avoid it"
description: "Commas inside names, semicolons from French Excel, quoted newlines, leading zeros. A practical look at turning spreadsheet rows into JSON objects and back again."
pubDate: 2026-12-30
category: "Web"
tags: ["CSV", "JSON", "Data", "Developer Tools"]
author: "Mr Salih"
generator: human
tldr:
  - "CSV and JSON carry the same table but disagree on headers, quoting, missing values and types."
  - "Semicolons appear in CSV written by Excel in French, Arabic and other locales because the comma is the decimal separator."
  - "Quoted fields can contain delimiters and newlines; naive splitting breaks them."
  - "Type guessing is convenient but should be off for phone numbers, postcodes and IDs with leading zeros."
faq:
  - q: "How do I convert a CSV file to JSON without uploading it?"
    a: "Paste the CSV into the CSV to JSON converter on this site or drop the file on it. The parsing runs in the browser tab: the first row becomes the keys, each following row an object, and the result can be copied or downloaded as a .json file."
  - q: "Why did my CSV open in one column in Excel?"
    a: "Excel in locales that use a comma as the decimal separator expects semicolons between columns. The converter detects the delimiter from the first line — comma, semicolon, tab or pipe — and lets you override it and choose the delimiter for the downloaded CSV."
  - q: "How are missing fields handled when converting JSON to CSV?"
    a: "The tool collects the union of every key across all objects in the order they are first seen, and fills missing values with an empty cell. That keeps columns aligned even when the JSON objects have slightly different shapes."
---

Spreadsheets and APIs describe the same table — rows and columns, cells that hold text or numbers — yet the file formats they use disagree about almost everything else. CSV is a flat list of lines with a delimiter and no types. JSON is structured text where every value has a name, and arrays of objects are how almost every web API returns data. Moving between the two is one of those small tasks that looks trivial until the first file with a comma in a customer name breaks it.

## What a CSV file really allows

The widely used RFC 4180 describes the usual rules: fields separated by a delimiter, records separated by line breaks, and a field that contains the delimiter, a quote or a newline must be wrapped in double quotes, with internal quotes doubled. That last rule is where naive converters fail. `"Rahali, Salih"` is one cell, not two cells. A cell can even span three lines — an address typed with line breaks — and still be a single value. A real parser is a small state machine: inside quotes a delimiter is text, outside quotes it separates; two consecutive quotes inside a quoted field mean one literal quote.

## The semicolon problem

Open a comma-separated file in Excel with a French or Arabic locale and the whole line lands in column A. The reason is historical: in those locales the comma is the decimal separator (`3,14`), so the list separator became the semicolon. Excel writes CSV with semicolons there, and many government and banking exports do the same. A converter that assumes commas produces one useless column. Detecting the delimiter by scanning the first line outside quotes for commas, semicolons, tabs and pipes — then letting you override the choice — handles both worlds.

## From CSV to JSON

With a header row, conversion is direct: each following row becomes an object whose keys come from the header, and the values are strings unless you ask for type guessing. Guessing turns `42` into a number, `3.5` into a decimal, `true` and `false` into booleans and empty cells into null. It also, correctly, leaves `007`, `+212600000000` and `75001` as text: those are identifiers, not quantities, and rounding or stripping zeros would corrupt them. Without a header the rows become arrays of values — what machine-learning notebooks and chart libraries usually expect.

## From JSON back to CSV

The return trip has one subtlety: JSON objects do not need to share shape. One row may have an `email` key and the next not. The converter walks every object, takes the union of keys in the order discovered, and writes an empty cell wherever a key is missing, so columns never slide. Values that contain the delimiter, quotes or newlines get quoted; nested objects and arrays are serialised as JSON inside the cell so nothing is silently dropped.

## Privacy and where this runs

Exports are rarely anonymous. They hold names, emails, phone numbers, order references and prices. The CSV to JSON tool here is a static page: parsing, conversion, preview and download all happen in the browser tab. Nothing is uploaded, no file is stored, and after the first load the page works offline. For a customer export that is the difference between a normal task and a data-protection incident.

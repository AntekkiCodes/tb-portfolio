---
title: Seasonal Catalog for Odoo 18
description: Personal project — a custom Odoo 18 Community module that shows new, in-season and stock status on the online shop.
tags:
  - project
  - odoo
  - python
  - qweb
  - xml-xpath
  - unit-testing
  - docker
  - catalog-management
---

**Personal project** — a custom **Odoo 18 Community** module that shows shop visitors which products are new, in season, low on stock or out of stock, and lets staff manage it in bulk. [Source on GitHub](https://github.com/AntekkiCodes/odoo-seasonal-catalog)

## Context

During my co-op I kept a public product catalog in line with the stock in the ERP by hand: updating stock and marking new and in-season products. This project builds that routine as a reusable Odoo module between the **Inventory** and **Website** apps. It runs on a fictional farm-stand catalog, so no company data is involved.

## What it does

- **Shop badges:** *New*, *In season*, *In stock*, *Low stock* and *Out of stock*, on the product grid and on each product page.
- **Seasons by month:** a product can be in season from September to February, and the module handles ranges that cross New Year.
- **Bulk actions:** select products in the list to mark them as new for 30 days, clear the flag, or set a season with a wizard.
- **Back office:** a Season tab on the product form, list columns and search filters for New, In season, Low stock and Out of stock.
- **Access control:** only the *Season Manager* group can use the season wizard.

## My role

I designed and built it on my own: the data model, the screens, the shop templates, the demo data and the tests. It runs in Docker Compose with PostgreSQL, and five unit tests cover the season logic, the new flag, the stock thresholds and the access rules.

## Stack

<div class="logo-wall">
  <span class="logo-item"><img src="https://cdn.simpleicons.org/odoo" alt="Odoo" loading="lazy" /> Odoo 18</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/python" alt="Python" loading="lazy" /> Python</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/postgresql" alt="PostgreSQL" loading="lazy" /> PostgreSQL</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/docker" alt="Docker" loading="lazy" /> Docker</span>
  <span class="logo-item"><img class="logo-adaptive" src="https://cdn.simpleicons.org/github" alt="GitHub" loading="lazy" /> GitHub</span>
</div>

Skills used: model inheritance, computed and searchable fields, XML/XPath view inheritance, QWeb templates, server actions, a wizard, groups and access rules, unit tests.

## Samples

<div class="media-slot">
  <img src="images/odoo-demo.gif" alt="Seasonal Catalog in the Odoo product list" loading="lazy"/>
</div>
<div class="media-slot">
  <img src="images/odoo-demo-2.gif" alt="Bulk selection action on product list" loading="lazy"/>
</div>

## What this taught me about ERP

- **Stock isn't a field on the product.** On-hand quantity is calculated from records per location, so a "stock status" has to be computed, and demo stock has to be set like an inventory count.
- **A computed field can't be searched by default.** To filter products by New or In season I had to write the search logic myself.
- **Access rules come with every new model.** Without them nobody but the superuser can use the model, which is why the wizard needed a group and a rule.
- **Not every product has stock.** Services and bundles show no badge, on purpose.

**Limits and next steps:** it targets Community edition and the main warehouse, and the low-stock threshold is a constant in the code. Making it a setting per product is the natural next step.

---
See more projects at: [[tags/project]].

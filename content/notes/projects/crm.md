---
title: Web-based CRM
description: Group project for a real client — a web application to manage member businesses, memberships and a member discount program.
tags:
  - project
  - crm
  - asp-net
  - entity-framework
  - sqlite
  - razor
  - web-design
  - csharp
  - role-based-access
  - excel-reporting
---

**Team project for a real client** — a web-based CRM for the **Niagara-on-the-Lake Chamber of Commerce**, built with ASP.NET Core by a team of 6 students, where I was the **UI designer and workflow developer**. [Source on GitHub](https://github.com/AntekkiCodes/NCC3-CRM)

## Context

The Chamber keeps track of member businesses, their memberships and a discount program that members offer each other. We built one application for it, with two sides: an admin and staff side for running the membership, and a portal for the members themselves. We worked in an Agile way, delivering the application in steps.

## What it does

- **Business and member directory:** search and filter by membership type and status. Records can be archived and restored, and a membership can be cancelled with a reason and later undone.
- **Public application form:** new businesses apply to join online.
- **Roles and staff management:** admins create staff accounts and assign their roles, and what each person sees depends on their role.
- **Member discounts:** businesses publish discounts, members get time-limited QR codes for them, and a business can scan a code to validate it.
- **Member portal:** a dashboard, a discount list, a membership card, an updates feed and profile and password settings.
- **Reports:** Excel exports for revenue, new and cancelled members, memberships by type and status, and memberships about to expire, plus an import screen for data.
- **Reminders:** a daily background job emails members whose membership is about to expire.

## My role

I was the **UI designer and workflow developer**. I designed the user interface and the navigation, and I built the screens and features that carry the everyday workflows: the **sidebar, dashboard and filters**, the **report export and data import screens**, and the **member sign-up and profile editing** features. I also fixed bugs in the business, discount and category controllers.

## Stack

<div class="logo-wall">
  <span class="logo-item"><img src="https://cdn.simpleicons.org/dotnet" alt=".NET" loading="lazy" /> .NET 9 / C#</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/sqlite" alt="SQLite" loading="lazy" /> SQLite</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/bootstrap" alt="Bootstrap" loading="lazy" /> Bootstrap</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/javascript" alt="JavaScript" loading="lazy" /> JavaScript</span>
  <span class="logo-item"><img src="https://cdn.simpleicons.org/html5" alt="HTML5" loading="lazy" /> HTML5</span>
  <span class="logo-item"><img class="logo-adaptive" src="https://cdn.simpleicons.org/github" alt="GitHub" loading="lazy" /> GitHub</span>
</div>

Skills used: ASP.NET Core MVC and Razor, Entity Framework Core, ASP.NET Identity with roles, Excel and CSV import and export, QR codes, background services, team work in Git.

## Samples

<div class="media-slot">
  <video data-autoplay muted loop playsinline preload="metadata" style="width:100%;height:auto;border-radius:6px" aria-label="Walkthrough of the CRM: member portal, then the admin side">
    <source src="images/crm-demo.mp4" type="video/mp4" />
  </video>
</div>
<p><em>Walkthrough of the member portal and the admin side. Contact details of real businesses are blurred.</em></p>

## What this taught me about ERP

- **A membership is a business process, not just a record.** It moves from application to active to expiring to cancelled, and the system has to support each step, the same way an order moves through an ERP.
- **Roles decide what a system is worth.** Admin, staff and member see different things, which is the same access-rights thinking I used in my Odoo module.
- **Reports are what the client actually uses.** Staff asked for Excel exports first, and clear numbers mattered more than clever screens.
- **Design follows the workflow.** I laid out the screens in the order people actually do their tasks (apply, renew, redeem a discount, export a report). That is the same thinking as mapping a business process before configuring an ERP.

---
See more projects at: [[tags/project]].

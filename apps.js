// Selected work. Add an app: append one object below. Cards render automatically.
const APPS=[
 {slug:"roletrack",platform:"Jira Cloud",name:"RoleTrack",tagline:"Role estimates & sprint capacity",description:'Estimate work by role, sync with native worklogs, and see sprint, backlog, and board capacity per role, so an overloaded role shows up before the sprint does. JQL aliases and CSV bulk import included.'},
 {slug:"subtask-manager",platform:"Jira Cloud",name:"Subtask Manager",tagline:"Bulk subtask operations",description:'Move, copy, and delete subtasks in bulk from the issue view or a project page, instead of opening them one at a time.'},
 {slug:"attachment-checker",platform:"Jira Cloud",name:"Attachment Checker",tagline:"Block disallowed file types",description:'Admins set an extension allowlist; disallowed uploads are removed after upload with an explanatory comment, or flagged in warn-only mode. Enforcement ships off until you turn it on.'},
 {slug:"announcement-banner",platform:"Confluence Cloud",name:"Announcement Banner",tagline:"Scheduled, targeted banners",description:'Schedule banners by space, page, group, or label, with recurrence, snooze, read acknowledgments, CSV export, and view analytics.'},
];
document.getElementById('selected-work-grid').innerHTML=APPS.map(a=>`<article class="card"><p class="kicker">${a.platform}</p><h3>${a.name}</h3><p class="tagline">${a.tagline}</p><p>${a.description}</p><p class="price"><strong>Free for teams up to 10.</strong></p><p><a href="apps/${a.slug}/migrate.html">Moving from the legacy app?</a></p></article>`).join('');

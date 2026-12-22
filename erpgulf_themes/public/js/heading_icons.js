// Tags workspace section headings with an icon name taken from their text, for the
// Blue theme's heading labels (see _blue.scss). Unrecognised headings get the grid.
const RULES = [
	[/shortcut/i, "grid"],
	[/kpi|chart|dashboard|analytics/i, "chart"],
	[/report|master/i, "layers"],
];

function tagHeadings() {
	document.querySelectorAll(".ce-header").forEach((el) => {
		const hit = RULES.find(([re]) => re.test(el.textContent || ""));
		const icon = hit ? hit[1] : "grid";
		if (el.getAttribute("data-eg-icon") !== icon) el.setAttribute("data-eg-icon", icon);
	});
}

// Workspaces render after page load and on every navigation, so watch for new headings.
let queued = false;
function schedule() {
	if (queued) return;
	queued = true;
	requestAnimationFrame(() => {
		queued = false;
		tagHeadings();
	});
}

function start() {
	tagHeadings();
	new MutationObserver(schedule).observe(document.body, {
		childList: true,
		subtree: true,
		characterData: true,
	});
}

if (document.body) start();
else document.addEventListener("DOMContentLoaded", start);
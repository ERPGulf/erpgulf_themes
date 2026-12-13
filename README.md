# ERPGulf Themes

Desk themes for Frappe / ERPNext **v16.50 and above** (the release with the dock and module sidebars). Themes only: no doctypes, no reports, no business logic.

| Theme | Look |
| --- | --- |
| **ERPGulf** (default) | Navy shell and sidebar, light-grey page, white cards, red accent |
| **Claudion Day** | Light theme, dark-green navigation, teal accent |
| **Claudion Night** | Dark theme, built on Frappe's own dark mode |
| **Blue** | Royal-navy sidebar, concrete-textured page, white cards, orange buttons, amber marker on the page you are on |

**For designers:** [DESIGN.md](DESIGN.md) lists every colour (with hex codes), the fonts, and how each element is styled in each theme.

## Install

```bash
bench get-app https://github.com/ERPGulf/erpgulf_themes.git
bench --site your-site install-app erpgulf_themes
bench build --app erpgulf_themes
```

## What it does

- Adds these four themes to the theme switcher (user menu → Toggle Theme, or `Ctrl+Shift+G`), ahead of Frappe's own Automatic, Light and Dark.
- Saves each user's choice on the server (`User.desk_theme`), so it follows them across browsers.
- Sets **ERPGulf** as the default: on install every user gets it, and so does each new user. To change the default, edit `DEFAULT_THEME` in `erpgulf_themes/theme.py`.
- On install and on every migrate, users with no theme set get the default. A user's own choice, including Frappe's Light, Dark and Automatic, is never overwritten.

Frappe's built-in Light, Dark and Automatic themes stay available. They are shown as Frappe ships them; this app does not restyle them.

## Uninstall

```bash
bench --site your-site uninstall-app erpgulf_themes
```

Uninstalling removes the theme options and puts every user back on Frappe's Light theme.

## Notes

- Works with both desktop layouts in v16.50 (the new "Apps" layout with the dock, and the old layout). The dock and the module sidebars are styled in all three themes.
- Module and sidebar icons are Frappe's own, coloured by the theme.
- The screens added in v16.50 (print designer, DocType Settings, data import wizard, Kanban, list layouts, component library) are themed through Frappe's colour tokens, which each theme remaps.
- Do not install alongside an app that ships the same themes (for example the theme code in `claudion4saudi`): both would override the theme switcher.
- Claudion Night sets the page to Frappe's `dark` theme and keys its own rules on `data-theme-mode="claudionnight"`, so everything in Frappe that checks for dark mode follows it.
- Fonts: Host Grotesk and Young Serif, both under the SIL Open Font License (see `erpgulf_themes/public/fonts/`).

## Layout

```
erpgulf_themes/
  hooks.py                      asset includes, switch_theme override, install hooks
  theme.py                      theme list, save choice, setup / teardown
  public/js/theme_switcher.js   the three-theme switcher
  public/scss/themes/           one stylesheet per theme, plus shared base
  public/fonts/  public/images/ fonts and icons the themes use
```

## License

MIT

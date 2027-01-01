# Changelog

## [0.4.1](https://github.com/xaamin/elementaria/compare/v0.4.0...v0.4.1) (2027-01-01)

### Bug Fixes

* **dropdown:** size the menu from the free space instead of a fixed 300px ([3dfea2c](https://github.com/xaamin/elementaria/commit/3dfea2ce52f00fed6b1621b8cdfa7aac5cda7483))

## [0.4.0](https://github.com/xaamin/elementaria/compare/v0.3.0...v0.4.0) (2027-01-01)

### ⚠ BREAKING CHANGES

* **datatable:** the text perPageOption is gone; projects that pass it to
  setElementariaLang must remove it.

### Features

* **datatable:** only numbers in the page size select, with an optional text after it ([3412c95](https://github.com/xaamin/elementaria/commit/3412c959294515344b0b9f217e262798d16440f7))

## [0.3.0](https://github.com/xaamin/elementaria/compare/v0.2.1...v0.3.0) (2027-01-01)

### Features

* **datatable:** page size select on the left of the pagination ([8ba287b](https://github.com/xaamin/elementaria/commit/8ba287b30e5a4de2b38a3020052da191154381a3))

## [0.2.1](https://github.com/xaamin/elementaria/compare/v0.2.0...v0.2.1) (2026-12-31)

### ⚠ BREAKING CHANGES

* **toaster:** UIThemeProvider no longer mounts ToasterProvider. Projects that use useToaster must mount it once, outside of UIThemeProvider; without it, useToaster throws.

### Features

* add a header slot to the tab bar more drawer ([904449f](https://github.com/xaamin/elementaria/commit/904449fd622e7baa131a6af155fc9e7b8ebac1a4))
* demo app in example/ and the component tests next to each component ([fc9e094](https://github.com/xaamin/elementaria/commit/fc9e094cc0d1cc3e822157d065b7e1c60af8bfa7))
* **toaster:** make the toaster optional, mounted by the app instead of UIThemeProvider ([ae86092](https://github.com/xaamin/elementaria/commit/ae860924ff01264f906ed7b9479a1a53d82b2fc7))
* **tooltip:** dark box with light text that shows in both themes, and the names of the icon-only sidebar items in a tooltip on web ([659dbf1](https://github.com/xaamin/elementaria/commit/659dbf12cadec27d7c3e8740bdad1acc917f1c29))

### Bug Fixes

* centre the empty state description in the secondary text colour and accept className and descriptionClassName ([d023256](https://github.com/xaamin/elementaria/commit/d023256f68fe86f48f50754f99e40fec6ad4f09f))
* **example:** generate the API reference before the web type check ([ebb8798](https://github.com/xaamin/elementaria/commit/ebb879899818267de00be592de4f06ccb984759a))
* **icon:** draw the named sizes with the width and height of the SVG, so its shapes keep their size on web ([8532436](https://github.com/xaamin/elementaria/commit/85324363c0188ace694489384b32ea853150fa21))
* install the packages that flash-calendar and reanimated need and npm may not add ([9c6d88e](https://github.com/xaamin/elementaria/commit/9c6d88e838483e93c8169fdc9f2436a7f34d9dcf))
* name the dropdown items after their text at any depth, and wrap several pieces of text in one text component ([32e3aec](https://github.com/xaamin/elementaria/commit/32e3aec8db8401f44f9e8af223d101d1221d6427))

## [0.2.0](https://github.com/xaamin/elementaria/compare/v0.1.1...v0.2.0) (2026-12-13)

### Features

* **datatable:** add bottomSpace, empty space after the last row or card inside the scroll ([3066c60](https://github.com/xaamin/elementaria/commit/3066c602122c6d94bd28d07b7be06864754f6c90))
* **datatable:** total row count in the pagination and sorting by column ([d3ee050](https://github.com/xaamin/elementaria/commit/d3ee0508cfc5568791ff8ea557fbd02902738be3))
* **form:** RadioGroup with exclusive, controllable selection ([9d4124a](https://github.com/xaamin/elementaria/commit/9d4124ac78ed14b7e2c556afcaf7bd1b657eebac))
* **form:** DateInput opening in a full-width bottom sheet on a phone ([6ed9e1a](https://github.com/xaamin/elementaria/commit/6ed9e1ab43d08b00b9d28dbebcb85081085fe009))
* FileInput summing up a long selection («and 11 more»), DataTable cards that load more on mobile, Drawer contentClassName and Button accessibilityState ([a1cf147](https://github.com/xaamin/elementaria/commit/a1cf147bbe4965e35510b750426e7f954c73cafe))
* add the navigation (Sidebar, TabBar, NavDrawer and NavigationProvider), BulkActionBar and Editable ([5392d77](https://github.com/xaamin/elementaria/commit/5392d778e7bb999792c04b4be40a7ea93183ddd7))
* add the split dropdown toggle size, Confirm confirmVariant, NavItem onPress and TabBar moreBadge, DataTable cards and the stepper and input fixes ([5052861](https://github.com/xaamin/elementaria/commit/50528613ccb508126d3524311321054ae0f95fd6))
* add Toaster (useToaster), Fab, Escape closing only the topmost overlay and className precedence fixes ([46fcd6f](https://github.com/xaamin/elementaria/commit/46fcd6f2ff6cd4a5982fd5d7e35f515342ab3ffa))
* add the English texts of the components, setElementariaLang and Progress ([5c67851](https://github.com/xaamin/elementaria/commit/5c67851215ee2e8c3f65d975d1688ec085180d2f))
* add the type scale of the theme and document it ([8dac511](https://github.com/xaamin/elementaria/commit/8dac51111584b86f8bd10cb0b4f24a889a932caf))
* **tabs:** onChange, controlled with activeTab ([f201b05](https://github.com/xaamin/elementaria/commit/f201b0574d56564734dc7374f7aee42600267067))

### Bug Fixes

* **import:** skip the CLAUDE.md guide of components/ui ([12c1eee](https://github.com/xaamin/elementaria/commit/12c1eee9f29e2078b59b9f3e6d1d4432a5f0fc3c))
* **modal:** cap the content height so a long body scrolls instead of overflowing the screen ([f6f17ff](https://github.com/xaamin/elementaria/commit/f6f17ff026f372b63c154b7f27760263096833f4))

## [0.1.1](https://github.com/xaamin/elementaria/compare/v0.1.0...v0.1.1) (2026-12-02)

### Features

* update the components and their web adapters ([e55f70c](https://github.com/xaamin/elementaria/commit/e55f70c388a4e9dad9efd12a41ae3b7bc1bdd465))
* add DateInput minDate, maxDate and year navigation ([a0e23c5](https://github.com/xaamin/elementaria/commit/a0e23c53d77280290498373af2b1c986313ac58a))
* use the Badge colors in Button and Alert ([a5c81bc](https://github.com/xaamin/elementaria/commit/a5c81bc49a9a96c869feb5a866fe82100000ad9e))
* add the Button rounded radius and icon shape, form helpText and Alert onLayout ([31ce47d](https://github.com/xaamin/elementaria/commit/31ce47d7a8fbf09f7d9a0e7fb318f6978f06fd36))
* add the shared variant color recipes ([2473ece](https://github.com/xaamin/elementaria/commit/2473ecea53049ccfd7be77ff4d3f593fbc29fb85))
* add the slate secondary scale ([bc8aa3c](https://github.com/xaamin/elementaria/commit/bc8aa3c5f94896ccc9eced19fdb14b7a271a0c9a))
* add the teal theme and the component recipes ([ffe244b](https://github.com/xaamin/elementaria/commit/ffe244b5a255896db1e244babbf73f42fe33e4b1))
* add the typed Button variants, outline contrast and ui-only ref types ([5550bec](https://github.com/xaamin/elementaria/commit/5550bec67a8e0d0732f7f8f50df194cdc38dc70c))

### Bug Fixes

* make the DataTable stripes stand out ([290f131](https://github.com/xaamin/elementaria/commit/290f1319d30edf9a4e1a9c114f97bab4ade08e07))

## [0.1.0](https://github.com/xaamin/elementaria/releases/tag/v0.1.0) (2026-11-15)

### Features

- Registro inicial y CLI (`init`, `add`, `update`, `diff`, `list`).

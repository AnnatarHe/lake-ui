# Changelog

## [0.0.34](https://github.com/AnnatarHe/lake-ui/compare/v0.0.33...v0.0.34) (2026-12-17)


### Bug Fixes

* **overlay:** grow menus and popovers from their anchor, join arrows to the border ([#46](https://github.com/AnnatarHe/lake-ui/issues/46)) ([f7cc3df](https://github.com/AnnatarHe/lake-ui/commit/f7cc3df9f00912987858288b0c7621736b0db2d2))


### Continuous Integration

* **publish:** publish through npm trusted publishing ([812e619](https://github.com/AnnatarHe/lake-ui/commit/812e619b92f14237eb69f7d6fe1bd0cf1d07e928))
* **publish:** publish through npm trusted publishing ([023bc86](https://github.com/AnnatarHe/lake-ui/commit/023bc863201d83bcc30ede4edb6774e8b5cf4055))

## [0.0.33](https://github.com/AnnatarHe/lake-ui/compare/v0.0.32...v0.0.33) (2026-09-27)


### ⚠ BREAKING CHANGES

* **theme:** consumers must add `@import '@annatarhe/lake-ui/theme.css';` to their Tailwind v4 entry; `style.css` no longer contains any styles.

### Features

* **avatar:** add Avatar with initials fallback and accent/premium rings ([d7d29b7](https://github.com/AnnatarHe/lake-ui/commit/d7d29b7279f5d2b8fc21e19c0a7f896923b390ba))
* **badge:** add Badge with tones, variants and sizes ([59db8ca](https://github.com/AnnatarHe/lake-ui/commit/59db8ca87b28cbc43147e4fc59fa9901a91e70d9))
* **button:** add Button with variants, loading state and render polymorphism ([daa22c4](https://github.com/AnnatarHe/lake-ui/commit/daa22c41958cadf8cc3e171a8a3c0425dbbea836))
* **card:** add `as` and pass through HTML attributes ([77c161e](https://github.com/AnnatarHe/lake-ui/commit/77c161e1914463045a37f19e72ec11131c2ff01d))
* **components:** add button, menu, tabs and other primitives ([f6e47c3](https://github.com/AnnatarHe/lake-ui/commit/f6e47c3098e9fd3716aef25242c142d059b86335))
* **confirm-dialog:** add ConfirmDialog with async confirm handling ([320ec89](https://github.com/AnnatarHe/lake-ui/commit/320ec892e913f3af02fbb49e942a6d95ebe67f62))
* **empty-state:** add EmptyState with icon, description and action ([a9a867f](https://github.com/AnnatarHe/lake-ui/commit/a9a867f3bc6e428ce7ffa979613f8390efb134c6))
* **empty-state:** allow headingLevel 1 for full-page states ([6dc51e7](https://github.com/AnnatarHe/lake-ui/commit/6dc51e7734d302cd16fb43a1a0d09e40d103a767))
* **form:** add CheckboxField with description, error and indeterminate state ([97454cd](https://github.com/AnnatarHe/lake-ui/commit/97454cd44d97a572663db22b665598bb2999fb49))
* **icon-button:** add a square IconButton named by its label ([bdd9844](https://github.com/AnnatarHe/lake-ui/commit/bdd9844b91a945a0b5411da8f6918cb0a6d7242d))
* **index:** export cn and component prop types from the root entry ([51088c3](https://github.com/AnnatarHe/lake-ui/commit/51088c3cc51370bad4d79f93055a1c27d20640f7))
* **index:** export the new primitives as package entries ([1f59667](https://github.com/AnnatarHe/lake-ui/commit/1f59667a82b5777ed4355b107483eac8eae2bf2a))
* **kbd:** add a Kbd keyboard hint ([50f60ac](https://github.com/AnnatarHe/lake-ui/commit/50f60ace4d7f13ba4ad58d9caef29f300096b2be))
* **menu:** add an accessible Menu built on floating-ui ([7883108](https://github.com/AnnatarHe/lake-ui/commit/78831085b0059dda34e321fbe340c4be6102ac2e))
* **nav-tabs:** add server-safe NavTabs for route-driven navigation ([c692863](https://github.com/AnnatarHe/lake-ui/commit/c692863930b049edc7ae73978c9e8a37741644e2))
* **navbar:** add `as`, `innerClassName`, `animated` and attribute passthrough ([4386c0e](https://github.com/AnnatarHe/lake-ui/commit/4386c0ea2e057c0e91a5d818fb5d6bd3af52e43e))
* **overlay:** add footer, hideCloseButton, modal size and smarter initial focus ([7f59036](https://github.com/AnnatarHe/lake-ui/commit/7f590363d2c78ee14a5bbef371988d9a6a42939c))
* **popover:** add a click-triggered Popover dialog ([af26bc3](https://github.com/AnnatarHe/lake-ui/commit/af26bc3e46952d6f7123d10cf3c7ca92164a550f))
* **progress:** add Progress with determinate and indeterminate bars ([6763e13](https://github.com/AnnatarHe/lake-ui/commit/6763e13ddc282ecc0a7d01a4177519d7e7606f56))
* **segmented-control:** add a radiogroup SegmentedControl with arrow-key selection ([f682d72](https://github.com/AnnatarHe/lake-ui/commit/f682d7278f316c1acb0f7ed375f1a4e76e52852c))
* **skeleton:** add Skeleton with rect, text and circle shapes ([8045421](https://github.com/AnnatarHe/lake-ui/commit/80454217369f338b5c9eecd99c9e78e7fbaeec47))
* **spinner:** add a server-safe Spinner with an accessible label ([7ab4877](https://github.com/AnnatarHe/lake-ui/commit/7ab487716dab085314c13aaae122ef2e9e5c5d3b))
* **tabs:** add Tabs and TabPanel implementing the ARIA tabs pattern ([3d4f86b](https://github.com/AnnatarHe/lake-ui/commit/3d4f86bd33ea24d8a4b9f3ae4d9dbe9972ae4ba0))
* **theme:** add semantic token layer and theme.css export ([73ae88c](https://github.com/AnnatarHe/lake-ui/commit/73ae88cb07a2eacee7025a64d00674931893890e))


### Bug Fixes

* **contribution-wall:** drop matchMedia dark detection and add an accent scheme ([6182ebe](https://github.com/AnnatarHe/lake-ui/commit/6182ebed813d09fde259da9ee7460e7cb9eaa4b4))
* **dropdown-button:** close on Escape and name the menu button ([be553bb](https://github.com/AnnatarHe/lake-ui/commit/be553bbcb5b0a872ee2ada3306e2546d2c4fa3f8))
* **form:** link labels and errors in every field and make SelectField Tailwind-only ([8e7b46a](https://github.com/AnnatarHe/lake-ui/commit/8e7b46ac87666b8fea249a0c121c5b5d2fbee417))
* **table:** use theme tokens, stable row keys and overridable labels ([56995c4](https://github.com/AnnatarHe/lake-ui/commit/56995c42725d8399af1f3b73b8ce032eda2d72b7))
* **tooltip:** attach to the child directly and wire up accessible interactions ([5459744](https://github.com/AnnatarHe/lake-ui/commit/54597444bd3eaf1b5dcbd1c04664d98772c590f2))


### Code Refactoring

* **dropdown-button:** rebuild the menu on Menu ([4af5c37](https://github.com/AnnatarHe/lake-ui/commit/4af5c378ab3defec7709b9faa91a8eb7ded1c25c))


### Documentation

* **readme:** document the new primitives ([9143646](https://github.com/AnnatarHe/lake-ui/commit/9143646c12abe1699dd91c4cb8b8ddb916a25878))
* **readme:** document theme.css, tokens, overrides and the utils entry ([389f86e](https://github.com/AnnatarHe/lake-ui/commit/389f86e8665084cbb2ec5593c5ae7106b2d6c991))


### Build System

* **storybook:** compile Tailwind with @tailwindcss/vite and add a theme toolbar ([9f4f106](https://github.com/AnnatarHe/lake-ui/commit/9f4f1063b5d6728b60c65711cf76d94bae836d54))

## [0.0.32](https://github.com/AnnatarHe/lake-ui/compare/v0.0.31...v0.0.32) (2026-09-06)


### Features

* **dropdown-button:** add split button with dropdown menu ([80bad1c](https://github.com/AnnatarHe/lake-ui/commit/80bad1c578bf641bc10a84654061c0f9065ab9c3))
* **form:** add modern RadioGroup component with card-style options ([4a8ded0](https://github.com/AnnatarHe/lake-ui/commit/4a8ded077395063067a3fcd7e32de731038f626e))
* **sheet:** add slide-in drawer component with left/right support ([68125cb](https://github.com/AnnatarHe/lake-ui/commit/68125cb4cfdf7beb93438e3f7c8251c5cc9e3bd2))


### Bug Fixes

* **overlays:** share accessible modal and sheet behavior ([e201eb9](https://github.com/AnnatarHe/lake-ui/commit/e201eb96ea3412ce15ea8f59396cff9011cf673e))
* **overlays:** share accessible modal and sheet behavior ([fdb8935](https://github.com/AnnatarHe/lake-ui/commit/fdb8935b8bc8a2c6a4c79d93118d1a9f9542c2bf))
* **tooltip:** animate from anchor direction instead of always from top ([4c88b81](https://github.com/AnnatarHe/lake-ui/commit/4c88b81db5121c8febce0c3cf8d3744af058e23e))


### Code Refactoring

* reorganize lake UI components and workflows ([13eef2c](https://github.com/AnnatarHe/lake-ui/commit/13eef2c9a388bc9bb7d3f9363079afd82231c4aa))


### Documentation

* register new components and update documentation ([c2b43f1](https://github.com/AnnatarHe/lake-ui/commit/c2b43f18ef21af0002e179204d3b77b657029a59))


### Miscellaneous

* **deps:** upgrade node to 26 ([aa2de4d](https://github.com/AnnatarHe/lake-ui/commit/aa2de4df33cd82c85067910bf5be603b6bd0b0e3))
* **deps:** upgrade node to 26 ([a844fbb](https://github.com/AnnatarHe/lake-ui/commit/a844fbb271a76abd76066de9aecbe73cb090aa0f))
* release 0.0.32 ([e30b2fd](https://github.com/AnnatarHe/lake-ui/commit/e30b2fdc68c61166bf474f6002652505b35cb218))
* rename default branch to main ([cdd2e0c](https://github.com/AnnatarHe/lake-ui/commit/cdd2e0cc12be21c6eeb4dccfec785120d29a87b8))
* upgrade dependencies and tighten library maintenance ([fe20ed6](https://github.com/AnnatarHe/lake-ui/commit/fe20ed630f9496984b13586a223c9647316d8832))


### Continuous Integration

* configure patch-only release please ([9fc967c](https://github.com/AnnatarHe/lake-ui/commit/9fc967cbe179f33822b6f9f3c9dd62bb44847f9c))

## [0.0.31](https://github.com/AnnatarHe/lake-ui/compare/v0.0.30...v0.0.31) (2026-02-15)


### Bug Fixes

* **build:** use src/* glob in npmignore to preserve src directory ([d4ad1be](https://github.com/AnnatarHe/lake-ui/commit/d4ad1be79ba7ffe18561486addd80b957950be1f))

## [0.0.30](https://github.com/AnnatarHe/lake-ui/compare/v0.0.29...v0.0.30) (2026-02-15)


### Bug Fixes

* **build:** exclude dev files from npm package ([72bdec5](https://github.com/AnnatarHe/lake-ui/commit/72bdec5159d6af03796714cb86106e156a5e90dc))

## [0.0.29](https://github.com/AnnatarHe/lake-ui/compare/v0.0.28...v0.0.29) (2026-02-15)


### Features

* **table:** add sub-component architecture, glass variant, and infinite scroll ([ddf2181](https://github.com/AnnatarHe/lake-ui/commit/ddf218125eab4d24cdabdddce209479d55cd15ec))
* **table:** add sub-components, glass variant, and infinite scroll ([36cc5fe](https://github.com/AnnatarHe/lake-ui/commit/36cc5fe819ba679f84a43dcf6af96cf534b28356))


### Bug Fixes

* **table:** improve dark theme and mobile responsiveness ([5b928d6](https://github.com/AnnatarHe/lake-ui/commit/5b928d6cf16d0b61c6be8e6e3fdac46f8b66087d))
* **tooltip:** fix arrow placement and add Storybook stories ([d8ae525](https://github.com/AnnatarHe/lake-ui/commit/d8ae52535334f8a3c3f3da23d5f1b3fef0df9c75))
* **tooltip:** fix arrow placement and add Storybook stories ([6d304b4](https://github.com/AnnatarHe/lake-ui/commit/6d304b4c1f5ba5a1c3daafad73c74139e1fe33d7))
* **tooltip:** respect side placement prop and use autoPlacement ([2235181](https://github.com/AnnatarHe/lake-ui/commit/22351814abb31206d7858557e3b79514486f82f4))


### Miscellaneous Chores

* release 0.0.29 ([91c9c91](https://github.com/AnnatarHe/lake-ui/commit/91c9c91d0c9b474df7eceef8bfe0154ea4528b8f))

## [0.0.28](https://github.com/AnnatarHe/lake-ui/compare/v0.0.27...v0.0.28) (2025-08-09)


### Bug Fixes

* **contribution-wall:** remove unused variable in test ([605365f](https://github.com/AnnatarHe/lake-ui/commit/605365f5417b1ecaabca48a88233ee6ee2eb2c5c))

## [0.0.27](https://github.com/AnnatarHe/lake-ui/compare/v0.0.26...v0.0.27) (2025-08-09)


### Features

* **claude:** add Claude Code integration and project documentation ([fce43fc](https://github.com/AnnatarHe/lake-ui/commit/fce43fce46fde5b9d99b6e3c867b57dd31323676))
* **deps:** update all dependencies to latest versions ([6e56cdf](https://github.com/AnnatarHe/lake-ui/commit/6e56cdf30cbdc04a278e868d79ea722d421b1cf4))
* **theme:** implement elegant light theme across all components ([57072bb](https://github.com/AnnatarHe/lake-ui/commit/57072bbedc163521b235affe430a7e293889260b))


### Bug Fixes

* **docs:** add missing CSS import instruction in README example ([71ea154](https://github.com/AnnatarHe/lake-ui/commit/71ea154c66d5223e599ac3f7b5375a9e1c62434b))
* **docs:** update library description to highlight AI-powered features ([41c69b3](https://github.com/AnnatarHe/lake-ui/commit/41c69b331f073328d4a116bf66cb1ce86ebbb85c))
* **lint:** remove Biome linter and formatter in favor of ESLint ([65d6ee7](https://github.com/AnnatarHe/lake-ui/commit/65d6ee7b1b33f7a160296b3ce0e2f7b8eee3ce8c))
* **storybook:** upgrade storybook ([dd59605](https://github.com/AnnatarHe/lake-ui/commit/dd59605d91de569f7bcf0a9054b909d39cd23d1d))
* **style:** standardize arrow function syntax and formatting across codebase ([74e01a6](https://github.com/AnnatarHe/lake-ui/commit/74e01a654d273ab74dfc6591f6acbd903a3cae0e))


### Miscellaneous Chores

* release 0.0.27 ([8ced882](https://github.com/AnnatarHe/lake-ui/commit/8ced882912d49612605a6dba18df5b54da29615e))

## [0.0.26](https://github.com/AnnatarHe/lake-ui/compare/v0.0.25...v0.0.26) (2025-04-26)


### Features

* **textarea:** add textarea-field ([7e80950](https://github.com/AnnatarHe/lake-ui/commit/7e80950a71d52040e0c8c05d79e3b9231fb8d8cc))


### Bug Fixes

* **textarea:** add entry ([12f3d5c](https://github.com/AnnatarHe/lake-ui/commit/12f3d5c8a613504d942945dcb6f6b347163cd90a))


### Miscellaneous Chores

* release 0.0.26 ([3942d97](https://github.com/AnnatarHe/lake-ui/commit/3942d975ecce4b179e039a14e7c18e6b29ffd51e))

## [0.0.25](https://github.com/AnnatarHe/lake-ui/compare/v0.0.24...v0.0.25) (2025-04-19)


### Bug Fixes

* **css:** fix css import path ([e9f5c4d](https://github.com/AnnatarHe/lake-ui/commit/e9f5c4d572acb38c14755ce64d73dfc80254976f))

## [0.0.24](https://github.com/AnnatarHe/lake-ui/compare/v0.0.23...v0.0.24) (2025-04-17)


### Bug Fixes

* **form:** add storybook for form ([008f405](https://github.com/AnnatarHe/lake-ui/commit/008f405ab7a32a8868d544484c5a17075ec1ce34))
* **select:** custom select with new api ([de52b52](https://github.com/AnnatarHe/lake-ui/commit/de52b52d876f91bf6570c04c65b68256de20eab2))
* **storybook:** add storybook for test and preview ([9e8284b](https://github.com/AnnatarHe/lake-ui/commit/9e8284ba8493cac810f1f0f2a8a7e23cdcaaee9f))

## [0.0.23](https://github.com/AnnatarHe/lake-ui/compare/v0.0.22...v0.0.23) (2025-03-30)


### Bug Fixes

* **form:** fix bugs ([b80d4bb](https://github.com/AnnatarHe/lake-ui/commit/b80d4bbee79279fea5c9d8ae5d434eb356815dff))

## [0.0.22](https://github.com/AnnatarHe/lake-ui/compare/v0.0.21...v0.0.22) (2025-03-30)


### Bug Fixes

* **form:** support label in form element ([77f69d7](https://github.com/AnnatarHe/lake-ui/commit/77f69d712e84f519c64256bce1f89dd1d8f79d65))

## [0.0.21](https://github.com/AnnatarHe/lake-ui/compare/v0.0.20...v0.0.21) (2025-03-30)


### Bug Fixes

* **form:** support labels, loading and disabled in form fields ([1ea8e46](https://github.com/AnnatarHe/lake-ui/commit/1ea8e462cb778dbab0887bac7c3b1b5c97d71816))

## [0.0.20](https://github.com/AnnatarHe/lake-ui/compare/v0.0.19...v0.0.20) (2025-03-01)


### Bug Fixes

* **tooltip:** render tooltip with correct root dom ([e5113e8](https://github.com/AnnatarHe/lake-ui/commit/e5113e843bf7c2c9b734e69d11818ade03c3ee4d))

## [0.0.19](https://github.com/AnnatarHe/lake-ui/compare/v0.0.18...v0.0.19) (2025-03-01)


### Bug Fixes

* **select-field:** update props in SelectField ([3bd9b23](https://github.com/AnnatarHe/lake-ui/commit/3bd9b2373542d500a41afa75c8b5bd055e357c1a))

## [0.0.18](https://github.com/AnnatarHe/lake-ui/compare/v0.0.17...v0.0.18) (2025-02-28)


### Bug Fixes

* **lint:** fix lint issue ([30baa13](https://github.com/AnnatarHe/lake-ui/commit/30baa13ad785855d69e1594b7a61a0da59f8b550))

## [0.0.17](https://github.com/AnnatarHe/lake-ui/compare/v0.0.16...v0.0.17) (2025-02-28)


### Bug Fixes

* **pnpm:** update lock file and deps ([044ee99](https://github.com/AnnatarHe/lake-ui/commit/044ee9991dc67e6d65f70902692ebc0802dd51db))

## [0.0.16](https://github.com/AnnatarHe/lake-ui/compare/v0.0.15...v0.0.16) (2025-02-28)


### Features

* **contribution-wall:** add contribution wall ([ec06180](https://github.com/AnnatarHe/lake-ui/commit/ec06180fd552f19ccab7b2f3e551acd8b4af0c31))


### Miscellaneous Chores

* release 0.0.16 ([e2799f6](https://github.com/AnnatarHe/lake-ui/commit/e2799f6763aa4f1fbff159e57509e834bdd2289e))

## [0.0.15](https://github.com/AnnatarHe/lake-ui/compare/v0.0.14...v0.0.15) (2025-02-16)


### Bug Fixes

* **pkg:** fix import path ([3d0344a](https://github.com/AnnatarHe/lake-ui/commit/3d0344a85db46fa5e6f6c460ad4e9f1b966899f9))

## [0.0.14](https://github.com/AnnatarHe/lake-ui/compare/v0.0.13...v0.0.14) (2025-02-16)


### Bug Fixes

* **docs:** update docs ([1cd06d0](https://github.com/AnnatarHe/lake-ui/commit/1cd06d0cdc06b4d554f6bd1cac2e2be07f8027d9))

## [0.0.13](https://github.com/AnnatarHe/lake-ui/compare/v0.0.12...v0.0.13) (2025-02-16)


### Bug Fixes

* **build:** keep 'use client' direction ([f292949](https://github.com/AnnatarHe/lake-ui/commit/f292949985a28784c8ae5fadc9aebb2663c4a699))
* **vite:** support tree-shark in library ([c57d5f1](https://github.com/AnnatarHe/lake-ui/commit/c57d5f12beb0aabe9348b4e5ac2c50475faf1221))

## [0.0.12](https://github.com/AnnatarHe/lake-ui/compare/v0.0.11...v0.0.12) (2025-02-15)


### Bug Fixes

* **build:** ignore test files ([df24154](https://github.com/AnnatarHe/lake-ui/commit/df24154c8cecc424fc52a6826369a898705acf14))
* **modal:** disable scrollbar when modal shown ([da26cf8](https://github.com/AnnatarHe/lake-ui/commit/da26cf8ceba8cda6a818fd342957ca68059d8110))
* update build script and dist ([a191457](https://github.com/AnnatarHe/lake-ui/commit/a191457494cbc343790d0a33fca8db009c1a0e65))

## [0.0.11](https://github.com/AnnatarHe/lake-ui/compare/v0.0.10...v0.0.11) (2025-02-14)


### Features

* **tooltip:** add tooltip ([703e61f](https://github.com/AnnatarHe/lake-ui/commit/703e61f5c80a3e73953d83700b1d5067b485fc9b))


### Miscellaneous Chores

* release 0.0.11 ([ed44891](https://github.com/AnnatarHe/lake-ui/commit/ed4489117eb789c26dbe91518509ba0807451970))

## [0.0.10](https://github.com/AnnatarHe/lake-ui/compare/v0.0.9...v0.0.10) (2025-02-14)


### Bug Fixes

* **form:** add missing multip-select ([fdc307b](https://github.com/AnnatarHe/lake-ui/commit/fdc307b295c51d3cee7533a016e98291446f9605))

## [0.0.9](https://github.com/AnnatarHe/lake-ui/compare/v0.0.8...v0.0.9) (2025-02-14)


### Bug Fixes

* **ci:** remove jsr support ([645dab3](https://github.com/AnnatarHe/lake-ui/commit/645dab3c076c8cbedc2db3be5734591249b17a5f))
* **form:** add multip-select component ([6a9123a](https://github.com/AnnatarHe/lake-ui/commit/6a9123a3fe3e04ce8cf1a5bc97944484064d606d))

## [0.0.8](https://github.com/AnnatarHe/lake-ui/compare/v0.0.7...v0.0.8) (2025-02-14)


### Features

* **app:** add form, navbar components ([084d4f5](https://github.com/AnnatarHe/lake-ui/commit/084d4f54fa56049b98348e096f414f1eabe2ce7b))


### Bug Fixes

* **build:** add alias config in vite ([f4ddca8](https://github.com/AnnatarHe/lake-ui/commit/f4ddca837af2044b39e6dd9a099e4639ac2291a1))


### Miscellaneous Chores

* release 0.0.8 ([a902d63](https://github.com/AnnatarHe/lake-ui/commit/a902d63a56944c5b8883b08eebc0974063500fd8))

## [0.0.7](https://github.com/AnnatarHe/lake-ui/compare/v0.0.6...v0.0.7) (2025-02-12)


### Bug Fixes

* **license:** add license to pkg ([f6b60af](https://github.com/AnnatarHe/lake-ui/commit/f6b60af1fdc3ba815de6e263ccdc76bc827e4c2f))

## [0.0.6](https://github.com/AnnatarHe/lake-ui/compare/v0.0.5...v0.0.6) (2025-02-12)


### Bug Fixes

* **build:** add missing dts ([8048f46](https://github.com/AnnatarHe/lake-ui/commit/8048f4645b46a93d656076068bae655df6eab90f))

## [0.0.5](https://github.com/AnnatarHe/lake-ui/compare/v0.0.4...v0.0.5) (2025-02-12)


### Bug Fixes

* **build:** fix config ([1e2dba4](https://github.com/AnnatarHe/lake-ui/commit/1e2dba42be607f143a6185a589aa206afbf6ea46))

## [0.0.4](https://github.com/AnnatarHe/lake-ui/compare/v0.0.3...v0.0.4) (2025-02-12)


### Bug Fixes

* **build:** update build config ([753eac9](https://github.com/AnnatarHe/lake-ui/commit/753eac90f95d53995ccadf48349c0a5cf4a1b1e6))
* **ci:** update config ([14e0a07](https://github.com/AnnatarHe/lake-ui/commit/14e0a07b1d944989fde7eedf5f1b263aac7ede58))
* **ci:** update npm config ([0333f09](https://github.com/AnnatarHe/lake-ui/commit/0333f09d3d71bc65f2056977f278c2a9fc28af63))
* **ts:** fix ts return type ([35db70d](https://github.com/AnnatarHe/lake-ui/commit/35db70d9233e8f3dc783fe0fd16d8a52371537a8))

## [0.0.3](https://github.com/AnnatarHe/lake-ui/compare/v0.0.2...v0.0.3) (2025-02-12)


### Bug Fixes

* **npm:** fix npm ci config ([7d85f54](https://github.com/AnnatarHe/lake-ui/commit/7d85f54c5716928658827eebc565d2435202e232))

## [0.0.2](https://github.com/AnnatarHe/lake-ui/compare/v0.0.1...v0.0.2) (2025-02-12)


### Bug Fixes

* **ci:** ignore coverage file ([0279e13](https://github.com/AnnatarHe/lake-ui/commit/0279e136ec309f3ae1b8dcbc9c321dcdea92b575))

## 0.0.1 (2025-02-12)


### Features

* **app:** init project ([20102d8](https://github.com/AnnatarHe/lake-ui/commit/20102d85de395cef38d980573e88eed0284fe553))
* **app:** setup biome ([b6f23da](https://github.com/AnnatarHe/lake-ui/commit/b6f23dac9a4b3aa86578a3aa4502f1cc5af3e5dd))
* **app:** setup ci and tests ([a98b2a8](https://github.com/AnnatarHe/lake-ui/commit/a98b2a8e7fc940ef52455caa3aec1f289261dd4a))
* **modal:** add modal ([15c67cd](https://github.com/AnnatarHe/lake-ui/commit/15c67cd3da0ef5309da024dee6af9d451f94ab36))


### Bug Fixes

* **ci:** add basic build workflow ([9999e0d](https://github.com/AnnatarHe/lake-ui/commit/9999e0dc4736358d8082fb1877f78b0971c23b17))
* **ci:** fix ci ([ae0be35](https://github.com/AnnatarHe/lake-ui/commit/ae0be35607e347a83955bd6fe298fb8b853c8cac))
* **docs:** update readme ([2981885](https://github.com/AnnatarHe/lake-ui/commit/2981885a6233d33e9e765d1bf147419a5e1a7648))
* **modal:** add selector ([3480cfc](https://github.com/AnnatarHe/lake-ui/commit/3480cfc506c2e2550b391ab0ecfba5726a1c8afa))
* **modal:** add test for modal ([8e4dfa1](https://github.com/AnnatarHe/lake-ui/commit/8e4dfa18fb4922dba5ab75ee2a7503778ab6bb74))
* **ts:** fix build ([3cdf674](https://github.com/AnnatarHe/lake-ui/commit/3cdf6744af0799f7ea9b512c24cde5398c500f0b))


### Miscellaneous Chores

* release 0.0.1 ([aac155b](https://github.com/AnnatarHe/lake-ui/commit/aac155b952958d3599bd3188d41205fe3518a76a))

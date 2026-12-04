# Changelog

## [0.3.0](https://github.com/slightlee/nocterm/compare/v0.3.0-rc.1...v0.3.0) (2026-12-04)


### Features

* show group count inline after group name ([#166](https://github.com/slightlee/nocterm/issues/166)) ([b03a277](https://github.com/slightlee/nocterm/commit/b03a277863e7e9a4b9adce82ed736944c841ab55)), closes [#165](https://github.com/slightlee/nocterm/issues/165)


### Bug Fixes

* blend AI composer with panel background ([#164](https://github.com/slightlee/nocterm/issues/164)) ([2f40c27](https://github.com/slightlee/nocterm/commit/2f40c2751ede62726a66d6774a3629a04af83a67)), closes [#162](https://github.com/slightlee/nocterm/issues/162)
* remove search focus ring in sidebar ([#163](https://github.com/slightlee/nocterm/issues/163)) ([0aa43e2](https://github.com/slightlee/nocterm/commit/0aa43e2b368fa66ecef931ea210a247086aaa9de)), closes [#161](https://github.com/slightlee/nocterm/issues/161)


### Miscellaneous Chores

* declare v0.3.0 stable release ([#167](https://github.com/slightlee/nocterm/issues/167)) ([90fe2a7](https://github.com/slightlee/nocterm/commit/90fe2a7c8c3ff26f87ae404480a0cbb59c279640))

## [0.3.0-rc.1](https://github.com/slightlee/nocterm/compare/v0.3.0-beta.5...v0.3.0-rc.1) (2026-12-03)


### Features

* add privacy mode to mask server hosts ([#154](https://github.com/slightlee/nocterm/issues/154)) ([d966d2e](https://github.com/slightlee/nocterm/commit/d966d2ec4e3e5a3e9f6b8d7dbf0abbbef2ad3961))


### Bug Fixes

* show connection save errors only in dialog ([#153](https://github.com/slightlee/nocterm/issues/153)) ([5e6dc44](https://github.com/slightlee/nocterm/commit/5e6dc4438eabcea45637f7922c9fae178bb9924e))


### Miscellaneous Chores

* declare v0.3.0 rc release ([#158](https://github.com/slightlee/nocterm/issues/158)) ([ceaa063](https://github.com/slightlee/nocterm/commit/ceaa063016e5cc405c60e908ef4a75e4baf71718))

## [0.3.0-beta.5](https://github.com/slightlee/nocterm/compare/v0.3.0-beta.4...v0.3.0-beta.5) (2026-12-01)


### Features

* add configurable AI agent models ([#137](https://github.com/slightlee/nocterm/issues/137)) ([60ba37a](https://github.com/slightlee/nocterm/commit/60ba37a4322569e2f5b10df9a56ff5eccd9f6ab8))
* persist and restore native AI provider sessions ([5205c11](https://github.com/slightlee/nocterm/commit/5205c11ea14d00d9c2f998425317848e5b301fd0)), closes [#139](https://github.com/slightlee/nocterm/issues/139)


### Bug Fixes

* refine agent refresh and workspace empty states ([#148](https://github.com/slightlee/nocterm/issues/148)) ([1d87f7f](https://github.com/slightlee/nocterm/commit/1d87f7fd1a432ebc36935de6b5e12bda2dce31ac))
* refresh all agent versions ([#146](https://github.com/slightlee/nocterm/issues/146)) ([aa8fe26](https://github.com/slightlee/nocterm/commit/aa8fe265b9f26abb3af9b79e497406582dc24863)), closes [#145](https://github.com/slightlee/nocterm/issues/145)
* use application icon for Windows uninstaller ([#135](https://github.com/slightlee/nocterm/issues/135)) ([626fc8d](https://github.com/slightlee/nocterm/commit/626fc8d1d344d349b289a27427de77e9a37f30f8))

## [0.3.0-beta.4](https://github.com/slightlee/nocterm/compare/v0.3.0-beta.3...v0.3.0-beta.4) (2026-11-20)


### Features

* add safe text editing for local and remote files ([#130](https://github.com/slightlee/nocterm/issues/130)) ([1df2e72](https://github.com/slightlee/nocterm/commit/1df2e725f99c004eee97f6b51e407d103c45dcd2))


### Bug Fixes

* preload ssh shell integration via pty exec spawn ([#127](https://github.com/slightlee/nocterm/issues/127)) ([c5a41a8](https://github.com/slightlee/nocterm/commit/c5a41a843e3ed5c883db34299cdaef2e65e10cfd))
* preserve macos dmg layout in ci ([#131](https://github.com/slightlee/nocterm/issues/131)) ([c12367e](https://github.com/slightlee/nocterm/commit/c12367e3a6828967d421b7503332913a1c069629))
* rebind ai sessions to the terminal after ssh reconnect ([#128](https://github.com/slightlee/nocterm/issues/128)) ([e882fcc](https://github.com/slightlee/nocterm/commit/e882fcc7130e68b9f6640be7c08d245f73ad5689))

## [0.3.0-beta.3](https://github.com/slightlee/nocterm/compare/v0.3.0-beta.2...v0.3.0-beta.3) (2026-11-09)


### Features

* add ai provider brand icons ([#117](https://github.com/slightlee/nocterm/issues/117)) ([6117d47](https://github.com/slightlee/nocterm/commit/6117d4751c3dec6a37fee8268b88f33a332370db))


### Bug Fixes

* allow selecting extensionless SSH private keys ([#113](https://github.com/slightlee/nocterm/issues/113)) ([46aee7c](https://github.com/slightlee/nocterm/commit/46aee7c72a705c6c62e796242683234aff979f3b))
* erase stale ssh login prompt after bootstrap injection ([#116](https://github.com/slightlee/nocterm/issues/116)) ([3ce7c05](https://github.com/slightlee/nocterm/commit/3ce7c0574eff259e80a4f7709eee6c4e9bd7f776))
* finalize release pull request state ([#125](https://github.com/slightlee/nocterm/issues/125)) ([923df82](https://github.com/slightlee/nocterm/commit/923df829c36adca51cafe1c52209ff8584e2dfff)), closes [#124](https://github.com/slightlee/nocterm/issues/124)
* keep ssh connection output clean ([#122](https://github.com/slightlee/nocterm/issues/122)) ([a8f5124](https://github.com/slightlee/nocterm/commit/a8f5124393d2448c175417fad8c2579a4ede166b)), closes [#119](https://github.com/slightlee/nocterm/issues/119)
* preserve local login shell semantics ([#121](https://github.com/slightlee/nocterm/issues/121)) ([06f59d6](https://github.com/slightlee/nocterm/commit/06f59d6ef219efc0edce4b7a29496791afc5ec6c)), closes [#118](https://github.com/slightlee/nocterm/issues/118)

## [0.3.0-beta.2](https://github.com/slightlee/nocterm/compare/v0.3.0-beta.1...v0.3.0-beta.2) (2026-11-05)


### Features

* enable SSH visible AI execution by default ([#110](https://github.com/slightlee/nocterm/issues/110)) ([c4385a0](https://github.com/slightlee/nocterm/commit/c4385a09e9bc9f0c2772253f997d8f079daae09a))
* propagate ssh terminal connection error codes ([#105](https://github.com/slightlee/nocterm/issues/105)) ([0f529c1](https://github.com/slightlee/nocterm/commit/0f529c192774d239c4fc0251845bc4331199cfe1))


### Bug Fixes

* add Apple HIG margin to macOS app icon ([#108](https://github.com/slightlee/nocterm/issues/108)) ([d8663ce](https://github.com/slightlee/nocterm/commit/d8663ce3d70d65db10b7a7f8c674071a7dbaa177)), closes [#106](https://github.com/slightlee/nocterm/issues/106)
* preserve SFTP local path across tab switches ([#109](https://github.com/slightlee/nocterm/issues/109)) ([1dfdaf5](https://github.com/slightlee/nocterm/commit/1dfdaf50f3f85e284846207c16d749ec83a79eb8)), closes [#107](https://github.com/slightlee/nocterm/issues/107)

## [0.3.0-beta.1](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.7...v0.3.0-beta.1) (2026-10-27)


### Features

* detect AI command completion via OSC 633 shell integration ([#84](https://github.com/slightlee/nocterm/issues/84)) ([a2d84fa](https://github.com/slightlee/nocterm/commit/a2d84fa352abb15aa8b2547a3d7b2326e8380c60)), closes [#82](https://github.com/slightlee/nocterm/issues/82)


### Performance Improvements

* dispatch SFTP local file IO to the blocking pool ([#79](https://github.com/slightlee/nocterm/issues/79)) ([996ec3e](https://github.com/slightlee/nocterm/commit/996ec3e00c8c47552bea26482aa5d7e27a673eb7))


### Miscellaneous Chores

* declare v0.3.0 beta release ([#100](https://github.com/slightlee/nocterm/issues/100)) ([2614f31](https://github.com/slightlee/nocterm/commit/2614f3124b04d86fb2aee8a3d3b67723b3824144))

## [0.2.0-beta.7](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.6...v0.2.0-beta.7) (2026-10-24)


### Features

* add native macOS application menus ([#69](https://github.com/slightlee/nocterm/issues/69)) ([f5463fc](https://github.com/slightlee/nocterm/commit/f5463fc203e1ef2348270bde0496064c425181b4))
* add scoped AI sessions and task tracking ([#67](https://github.com/slightlee/nocterm/issues/67)) ([b1374e5](https://github.com/slightlee/nocterm/commit/b1374e55f4327487ae50eaee3a97ecd1b5d9b089))
* send terminal selection context to AI ([#75](https://github.com/slightlee/nocterm/issues/75)) ([6128760](https://github.com/slightlee/nocterm/commit/6128760685a0a36e92db091f9090545e202886a6)), closes [#74](https://github.com/slightlee/nocterm/issues/74)


### Bug Fixes

* sort file entries by modification time ([#71](https://github.com/slightlee/nocterm/issues/71)) ([b7935a3](https://github.com/slightlee/nocterm/commit/b7935a3078cbec51786b7504e0bc0568cbcd7af4))
* stabilize macOS local directory access ([#73](https://github.com/slightlee/nocterm/issues/73)) ([16344bd](https://github.com/slightlee/nocterm/commit/16344bd2cf73876072886033343d80d2901c85d0)), closes [#72](https://github.com/slightlee/nocterm/issues/72)

## [0.2.0-beta.6](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.5...v0.2.0-beta.6) (2026-10-20)


### Features

* refine session workspace UI ([6df277a](https://github.com/slightlee/nocterm/commit/6df277aedc36a80d675ad05a8fd8e2703b25c472)), closes [#62](https://github.com/slightlee/nocterm/issues/62)


### Bug Fixes

* set DPI-aware window icons to stop blurry taskbar icon ([#64](https://github.com/slightlee/nocterm/issues/64)) ([ef460f8](https://github.com/slightlee/nocterm/commit/ef460f8dac0a26d2f1fc2717554870d8fdd3f483))

## [0.2.0-beta.5](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.4...v0.2.0-beta.5) (2026-10-18)


### Bug Fixes

* align connection search controls with tab bar ([#58](https://github.com/slightlee/nocterm/issues/58)) ([b75030a](https://github.com/slightlee/nocterm/commit/b75030a745f118a486c31f76a7ce03017565a2aa))

## [0.2.0-beta.4](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.3...v0.2.0-beta.4) (2026-10-15)


### Features

* add custom title bar for windows frames ([#49](https://github.com/slightlee/nocterm/issues/49)) ([8501533](https://github.com/slightlee/nocterm/commit/8501533d7d3f17fe530320b51bfaea7dd4043f1e))


### Bug Fixes

* hide provider child process console windows on windows ([#54](https://github.com/slightlee/nocterm/issues/54)) ([3b4129a](https://github.com/slightlee/nocterm/commit/3b4129a22bd660628a7e527418944562a5f4896e))
* make ai providers work reliably on windows ([#48](https://github.com/slightlee/nocterm/issues/48)) ([d71b5e9](https://github.com/slightlee/nocterm/commit/d71b5e96d88182de88682de181c49ad2666ca5b3))
* prepend provider install directory to child process PATH ([#52](https://github.com/slightlee/nocterm/issues/52)) ([bb05ddd](https://github.com/slightlee/nocterm/commit/bb05dddaf7d831043f1c020ff54d25367535f543))

## [0.2.0-beta.3](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.2...v0.2.0-beta.3) (2026-09-27)


### Features

* expand terminal color themes and appearance customization ([#39](https://github.com/slightlee/nocterm/issues/39)) ([904ec27](https://github.com/slightlee/nocterm/commit/904ec2714ef6570b7dbdeb97d8403855334ee931))
* navigate ai composer input history with arrow keys ([#45](https://github.com/slightlee/nocterm/issues/45)) ([de3b8d2](https://github.com/slightlee/nocterm/commit/de3b8d2f81ad01f0728442d02248d4476b5d6a16))
* persist ai panel conversation history to sqlite ([#44](https://github.com/slightlee/nocterm/issues/44)) ([2e2dfcd](https://github.com/slightlee/nocterm/commit/2e2dfcd0780ccd81483fc8261ec6d95bb99d605e))


### Bug Fixes

* set a default term for pty shells ([#34](https://github.com/slightlee/nocterm/issues/34)) ([aeeeebb](https://github.com/slightlee/nocterm/commit/aeeeebb613f36a4e2676e93f21637b613c929dac))

## [0.2.0-beta.2](https://github.com/slightlee/nocterm/compare/v0.2.0-beta.1...v0.2.0-beta.2) (2026-09-21)


### Features

* stabilize release packaging and provider discovery ([#31](https://github.com/slightlee/nocterm/issues/31)) ([c97d836](https://github.com/slightlee/nocterm/commit/c97d83690b4bcc967596b7a18cdddaa513ddb437))

## [0.2.0-beta.1](https://github.com/slightlee/nocterm/compare/v0.1.0-beta.3...v0.2.0-beta.1) (2026-09-18)


### Features

* add AI agent workspace ([f473e9b](https://github.com/slightlee/nocterm/commit/f473e9b5abbdf503be325e99ca6bee09829f1878))


### Documentation

* define beta minor release transition ([38d4393](https://github.com/slightlee/nocterm/commit/38d4393213a042a11d93f710c8a550d516c5832a))

## [0.1.0-beta.3](https://github.com/slightlee/nocterm/compare/v0.1.0-beta.2...v0.1.0-beta.3) (2026-08-31)


### Features

* refine about page and external links ([b687965](https://github.com/slightlee/nocterm/commit/b687965f0a7976b32f3e728f87f78bdc047145a6))


### Bug Fixes

* support squash release commits ([#19](https://github.com/slightlee/nocterm/issues/19)) ([b9d1d6d](https://github.com/slightlee/nocterm/commit/b9d1d6dc21c9c34d95b233ac0b7b3594c4b95d89))

## [0.1.0-beta.2](https://github.com/slightlee/nocterm/compare/v0.1.0-beta.1...v0.1.0-beta.2) (2026-08-28)


### Bug Fixes

* allow verification of draft release assets ([#6](https://github.com/slightlee/nocterm/issues/6)) ([e5ba828](https://github.com/slightlee/nocterm/commit/e5ba82803e453ab479d4ac245f4abc5a0a60db74)), closes [#4](https://github.com/slightlee/nocterm/issues/4)
* build macOS installers for both architectures ([#5](https://github.com/slightlee/nocterm/issues/5)) ([f86e467](https://github.com/slightlee/nocterm/commit/f86e46756b8b69264a73d303c17e32e052627035)), closes [#4](https://github.com/slightlee/nocterm/issues/4)
* bundle desktop application icons ([#14](https://github.com/slightlee/nocterm/issues/14)) ([7fca53b](https://github.com/slightlee/nocterm/commit/7fca53b6a628ad967fd0786d106d910b99ef84d3)), closes [#12](https://github.com/slightlee/nocterm/issues/12)
* hide console window in Windows release builds ([eabdd3d](https://github.com/slightlee/nocterm/commit/eabdd3d922b71b1fdb89ce4be8e467e338ad502a))
* localize Windows installer ([#16](https://github.com/slightlee/nocterm/issues/16)) ([be71c5c](https://github.com/slightlee/nocterm/commit/be71c5c6dda96272bec4fda74ef029b968ca6c8e)), closes [#15](https://github.com/slightlee/nocterm/issues/15)
* prevent controls from triggering window drag ([e1b4a20](https://github.com/slightlee/nocterm/commit/e1b4a2006ed5f726620f13ce9d9f3a65f912dd8c)), closes [#9](https://github.com/slightlee/nocterm/issues/9)

## [0.1.0-beta.1](https://github.com/slightlee/nocterm/compare/b9a9270161c7fce3d33d0ef72ba678fe8899223c...v0.1.0-beta.1) (2026-08-27)


### Features

* adapt Windows window layout ([74a22ba](https://github.com/slightlee/nocterm/commit/74a22ba591ee97eab29a3259b27b150f3b94a7a5))
* add bulk close actions ([8ce9445](https://github.com/slightlee/nocterm/commit/8ce944553c71f3fa727dddf2ced61cf10f58c71e))
* implement connection and terminal capabilities ([4a7dbc4](https://github.com/slightlee/nocterm/commit/4a7dbc4d5fe385abd999b19d708817c2c282c042))
* implement SFTP file management ([6e10a80](https://github.com/slightlee/nocterm/commit/6e10a806e077565d05ed08512281a9de228f1ec7))
* migrate SSH and SFTP to in-process russh ([89b9461](https://github.com/slightlee/nocterm/commit/89b94617e0797c11f35818d7f6459d257857ec96))
* prefer PowerShell for Windows local terminals ([9a9ed55](https://github.com/slightlee/nocterm/commit/9a9ed55b052210ff4e9eabdb40faed4d57b74eb6))
* support copying terminal selections ([eb536aa](https://github.com/slightlee/nocterm/commit/eb536aaf802077f8a1499ba64a70a125e5bb8cec))


### Bug Fixes

* add Windows application icon ([62ca7ff](https://github.com/slightlee/nocterm/commit/62ca7ff58a4308b2fe3dd7c1a193d86550052656))
* align connection status indicators ([9928b96](https://github.com/slightlee/nocterm/commit/9928b9682ce8c29862968d1ba0e18aa97234ffce))
* enable dragging from tab bar gaps ([0029fb0](https://github.com/slightlee/nocterm/commit/0029fb078139609e7f9b42743227e245a2f75afb))
* make connection path test cross-platform ([2ed13a2](https://github.com/slightlee/nocterm/commit/2ed13a2720d2a05936c5a71abd3664d8447fa9fe))
* normalize cross-platform line endings ([7466350](https://github.com/slightlee/nocterm/commit/746635059bbfd94d100d5d58ec35983d92769ccd))
* restore native Windows title bar ([7b572b2](https://github.com/slightlee/nocterm/commit/7b572b28bf8c59666154b1f3f16f3e877a687d02))
* satisfy Windows terminal lint ([14fb62c](https://github.com/slightlee/nocterm/commit/14fb62c9e85d1f66188c77a06662546a30125569))
* validate release pull request head ([a7eedf6](https://github.com/slightlee/nocterm/commit/a7eedf6b4d3fa9b430cb0873a665fec59b699bda))

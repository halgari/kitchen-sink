![Kitchen Sink](nexus/header.png)

# Kitchen Sink

Kitchen Sink is a content mod for Pathfinder: Wrath of the Righteous. It brings options from the tabletop Pathfinder rules that the game does not have, and it is released in parts.

Owlcat brought a huge amount of Pathfinder into the game, but some options never made it in. This mod fills in those gaps. Everything comes from the Pathfinder rules (the SRD), so it is about as balanced as anything in Pathfinder is. The goal is more ways to play, not more power.

- Documentation: https://halgari.github.io/kitchen-sink/
- Downloads: [Nexus Mods](https://www.nexusmods.com/pathfinderwrathoftherighteous/mods/5304) and [Releases](https://github.com/halgari/kitchen-sink/releases).

## Status

The latest release is [0.2.0](https://github.com/halgari/kitchen-sink/releases/tag/v0.2.0). It contains:

- Necromancy: Raise Thrall, Create Juju Zombie, Control Undead, Command Undead, Undead Master and Desecrate, the Undead Lord cleric archetype, the Gravewalker witch archetype and the Magic Jar spell, with the channel energy feats they use.
- The Summoner and the Unchained Summoner, with their eidolons and evolutions, a Shape Eidolon page in the level up screen, and the tabletop creature lists for Summon Monster, including the game's own Summon Monster II to IX spells. The evolution page has a search field.
- Four summoner archetypes, new in 0.2.0: Synthesist, Master Summoner, Evolutionist and Naturalist, with the Rejuvenate Eidolon spell.

The documentation site describes only what is in this release. The full mod has much more (feats, class options, archetypes, the Mesmerist class), and parts of it will come in later releases. Later releases keep the same mod ID, so saves carry over.

## Installing

1. Download the zip from Releases.
2. Extract it into the game's Modifications folder, so that a `WrathMods.KitchenSink` folder ends up inside it. On Windows the folder is `%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous\Modifications`. On Linux under Proton it is the same path inside the game's Proton prefix.
3. Start the game and enable Kitchen Sink in the mod manager.

Saves made with Kitchen Sink may not load without it. Read Saves and uninstalling in the documentation before you remove it.

## This repository

The mod's source is not public yet. This repository holds:

- Releases: the packaged mod.
- `nexus/`: the Nexus Mods page text (`nexus-description.bbcode` to paste, `nexus-description.md` to read) and its images (`header` and `main`, as PNG and WebP).
- The `gh-pages` branch: the built documentation site. It is generated, so don't edit it by hand.

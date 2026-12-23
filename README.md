![Kitchen Sink](nexus/header.png)

# Kitchen Sink

Kitchen Sink adds tabletop Pathfinder options to Pathfinder: Wrath of the Righteous: 4 playable races, 5 classes and the Bloatmage prestige class, 80 archetypes, 10 psychic disciplines, 95 evolutions, 50 new spells, 127 new creature choices for the game's Summon Monster II to IX, 70 feats, 19 rage powers, 20 hexes, the butchering axe, 5 early firearms and 853 icons made for the mod.

- Psionics from Occult Adventures: the Psychic, with ten disciplines, phrenic amplifications and four archetypes, 37 psychic spells, and the Mesmerist, with stares, tricks and ten archetypes.
- Options for the classes the game already has: the Oracle's curses, mysteries and archetypes, archetypes for the cleric, druid, fighter and rogue, the missing features of the Stonelord paladin, witch hexes, wizard focused schools, bloodrager bloodlines, alchemist discoveries and variant channeling. The Bloatmage is a new arcane prestige class.
- Necromancy: raise skeletons and zombies and command them, make juju zombies, take over undead with Control Undead, possess a creature with Magic Jar, and cast Desecrate. The Undead Lord cleric and the Gravewalker witch are built around it.
- The Summoner, in two versions, with a full evolution list and a Shape Eidolon page in the level up screen where you spend the eidolon's points. Four archetypes change how it plays: Synthesist, Master Summoner, Evolutionist and Naturalist.
- The Synthesist fuses with the eidolon and wears its form, using its ability scores and natural attacks.
- Four new races, each with its own look in the game and on the character creation doll: the Ogre, a Large race that grows to Huge with Enlarge Person; the Wyrwood, a wooden construct that is repaired with Make Whole; the stone skinned Svirfneblin; and the Munavri, with spell resistance and light blindness.

Owlcat brought a huge amount of Pathfinder into the game, but some options never made it in. I started this mod because there are things I like to do at the tabletop, such as raising undead servants or playing a summoner, that the game does not support. Everything here comes from the Pathfinder rules (the SRD), so it is about as balanced as anything in Pathfinder is. The goal is more ways to play, not more power.

- Documentation: https://halgari.github.io/kitchen-sink/
- Downloads: [Nexus Mods](https://www.nexusmods.com/pathfinderwrathoftherighteous/mods/5304) and [Releases](https://github.com/halgari/kitchen-sink/releases).

## Status

The current version is 0.6.1. It fixes the Svirfneblin and Wyrwood ability scores with TabletopTweaks-Base installed, and corrects characters already made on 0.6.0 when their save loads. 0.6.0 added the Planar Extremist druid archetype and the four features the game's Stonelord paladin was missing, and fixed the game hanging at start with TabletopTweaks-Base installed. 0.5.0 added the Oracle (three curses, three mysteries and four archetypes), the Bloatmage prestige class, archetypes for the cleric (5), fighter (13) and rogue (25), 20 witch hexes, variant channeling, wizard focused schools, bloodrager bloodlines, alchemist discoveries, five anti-magic rage powers, combat, stamina, style and teamwork feats, and 320 new icons, on top of the Psychic, the Mesmerist, the Gunslinger, the Summoner, necromancy and the four races. Report problems on the [issues page](https://github.com/halgari/kitchen-sink/issues/new/choose). Download it from [Releases](https://github.com/halgari/kitchen-sink/releases); what changed in each version is in the [changelog](CHANGELOG.md), and the documentation is at https://halgari.github.io/kitchen-sink/.

## Installing

1. Download the zip from Releases.
2. Extract it into the game's Modifications folder, so that a `WrathMods.KitchenSink` folder ends up inside it. On Windows the folder is `%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous\Modifications`. On Linux under Proton it is the same path inside the game's Proton prefix.
3. Turn the mod on in `OwlcatModificationManagerSettings.json`, in the folder above Modifications (`%USERPROFILE%\AppData\LocalLow\Owlcat Games\Pathfinder Wrath Of The Righteous`). The game does not turn new mods on by itself. Create the file if it is not there, with this in it:

   ```json
   {
     "SourceDirectories": [],
     "EnabledModifications": ["WrathMods.KitchenSink"]
   }
   ```

   If the file already lists mods, add `"WrathMods.KitchenSink"` to the list, separated from the others by a comma. Kitchen Sink is `"WrathMods.KitchenSink"` and Wrath of the Crafters is `"WrathMods.TabletopCrafting"`.
4. Start the game and press Ctrl+M: the mod window lists Kitchen Sink once it has loaded. If it is not there, check the file: a JSON mistake stops every mod in it from loading, and a misspelled name is skipped.

Saves made with Kitchen Sink may not load without it. Read Saves and uninstalling in the documentation before you remove it.

## This repository

The mod's source is not public yet. This repository holds:

- Releases: the packaged mod.
- `nexus/`: the Nexus Mods page text (`nexus-description.bbcode` to paste, `nexus-description.md` to read) and its images (`header` and `main`, as PNG and WebP).
- The `gh-pages` branch: the built documentation site. It is generated, so don't edit it by hand.

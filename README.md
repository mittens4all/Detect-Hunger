# Detect Hunger

This behavior pack uses scripts to detect player hunger, saturation, and exhaustion levels. Assigns values to a scoreboard objective so you can use the scores target selector argument in your own commands.

## Installing the pack:

You may dowload the latest release from the [Releases Page](https://github.com/mittens4all/Detect-Hunger/releases)

Add the Detect Hunger add-on to your behavior packs on your world. Behavior packs may disable achievements, but editing the world with an NBT editor can re-enable achievements when uploading your world to a realm.

Re-enable achievements on either pc or mobile with the free NBT editor [Dovetail](https://github.com/Offroaders123/Dovetail)

## How to Use

There are three scoreboard objectives:
`detect:hunger`
`detect:saturation`
`detect:exhaustion`

You can target players using the scores selector argument in your commands:

```yaml
# Target players who have a max hunger level of 20
execute as @a[scores={detect:hunger=20}] run <command>
```

```yaml
# Target players who have a max saturation level of 20
execute as @a[scores={detect:saturation=20}] run <command>
```

```yaml
# Target players who have an exhaustion level of 4
execute as @a[scores={detect:exhaustion=4}] run <command>
```

```yaml
# Titleraw Actionbar
titleraw @a actionbar {"rawtext":[{"text":"Hunger: "}, {"score":{"name":"*","objective":"detect:hunger"}}, {"text":"\nSaturation: "}, {"score":{"name":"*","objective":"detect:saturation"}}, {"text":"\nExhaustion: "}, {"score":{"name":"*","objective":"detect:exhaustion"}}]}
```

## Author

- [@mittens4all](https://www.github.com/mittens4all)
- [Youtube](https://www.youtube.com/@mittens4all)

```js
       _                              _     _       _ _  
      (_)  _     _                   | |   | |     | | | 
 ____  _ _| |_ _| |_ _____ ____   ___| |___| |_____| | | 
|    \| (_   _|_   _) ___ |  _ \ /___)_____  (____ | | | 
| | | | | | |_  | |_| ____| | | |___ |     | / ___ | | | 
|_|_|_|_|  \__)  \__)_____)_| |_(___/      |_\_____|\_)_)
                                                         
```
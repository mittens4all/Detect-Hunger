import { world, system } from "@minecraft/server";

const objHunger = world.scoreboard.getObjective("detect:hunger") ?? world.scoreboard.addObjective("detect:hunger");
const objSaturation = world.scoreboard.getObjective("detect:saturation") ?? world.scoreboard.addObjective("detect:saturation");
const objExhaustion = world.scoreboard.getObjective("detect:exhaustion") ?? world.scoreboard.addObjective("detect:exhaustion");

system.runInterval(() => {
    const players = world.getPlayers();
    for (const player of players) {
        const playerHungerComp = player.getComponent("minecraft:player.hunger");
        const currentHunger = Math.ceil(playerHungerComp.currentValue);
        objHunger.setScore(player, currentHunger);

        const playerSaturationComp = player.getComponent("minecraft:player.saturation");
        const currentSaturation = Math.ceil(playerSaturationComp.currentValue);
        objSaturation.setScore(player, currentSaturation);

        const playerExhaustionComp = player.getComponent("minecraft:player.exhaustion");
        const currentExhaustion = Math.ceil(playerExhaustionComp.currentValue);
        objExhaustion.setScore(player, currentExhaustion);
    }
});

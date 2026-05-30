import { system, CommandPermissionLevel, Player } from '@minecraft/server';
import { MinecraftEntityTypes, MinecraftDimensionTypes } from '@minecraft/vanilla-data';

system.beforeEvents.startup.subscribe(({ customCommandRegistry }): void => {
	if (!customCommandRegistry) return;

	customCommandRegistry.registerCommand({
		name: 'bt:portalcoords',
		description: 'Calculate optimal portal coordinates',
		permissionLevel: CommandPermissionLevel.Any,
		cheatsRequired: false,
	}, (context): void => {
		const player = context.sourceEntity;
		if (!player || player.typeId !== MinecraftEntityTypes.Player) return;

		const dim = player.dimension.id;
		const px = Math.floor(player.location.x);
		const py = Math.floor(player.location.y);
		const pz = Math.floor(player.location.z);

		if (dim === MinecraftDimensionTypes.Overworld) {
			const nx = Math.floor(px / 8);
			const nz = Math.floor(pz / 8);

			(player as Player).sendMessage({
				translate: 'bt.portal_coords.overworld',
				with: [px.toString(), py.toString(), pz.toString(), nx.toString(), py.toString(), nz.toString()],
			});
		} else if (dim === MinecraftDimensionTypes.Nether) {
			const ox = px * 8;
			const oz = pz * 8;

			(player as Player).sendMessage({
				translate: 'bt.portal_coords.nether',
				with: [px.toString(), py.toString(), pz.toString(), ox.toString(), py.toString(), oz.toString()],
			});
		} else {
			(player as Player).sendMessage({ translate: 'bt.portal_coords.error' });
		}
	});
});

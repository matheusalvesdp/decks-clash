// Gerado por rotina/atualizar.mjs em 30/12/2026. Não edite à mão.
// carta: nome,id-26000000,raridade(k=campeão),nível(0=não tem),desbloqueado(1=evolução 2=herói 3=ambos),existe(idem),elixir,cópias
const ATUALIZADO = "30/12/2026";
const JOGADOR = "Alves Hq";
const NIVEIS = "30/12/2026";
const FONTES = {"ranked":{"de":"API","quem":"jogadores de Ranked de vários países","ate":"30/12/2026","periodo":"25/12 a 30/12/2026","partidas":"176 mil","peso":600},"crown":{"de":"API","quem":"jogadores de Ranked de vários países e do topo mundial","ate":"28/12/2026","periodo":"25/12 a 28/12/2026","partidas":"29 mil","peso":300},"guerra":{"de":"DeckRoyale","ate":"20/12/2026","partidas":"","peso":1500},"topo":{"de":"API","quem":"jogadores entre os 1.000 melhores do mundo","ate":"30/12/2026","periodo":"26/12 a 30/12/2026","partidas":"32 mil","peso":600},"pop":{"de":"API","quem":"jogadores de Ranked de vários países","ate":"30/12/2026","periodo":"25/12 a 30/12/2026","partidas":"176 mil","peso":600}};
const AVISOS = {};
const CARTAS = `archer_queen,72,k,16,0,1,5,0 archers,1,c,16,1,1,3,0 arrows,2000001,c,16,0,0,3,0 baby_dragon,15,e,16,1,1,4,0 balloon,6,e,15,0,2,5,189 bandit,46,l,16,0,0,3,0 barbarian_barrel,2000015,e,16,2,2,2,0 barbarian_hut,1000005,r,15,0,0,6,3393 barbarian_king,108,k,11,0,0,7,12 barbarians,8,c,16,1,1,5,0 bats,49,c,16,1,1,2,0 battle_healer,68,r,15,0,0,4,1810 battle_ram,36,r,16,1,1,4,0 berserker,102,c,15,2,2,2,15019 bomb_tower,1000004,r,15,0,0,4,2099 bomber,13,c,16,0,1,2,0 boss_bandit,103,k,14,0,0,6,12 bowler,34,e,16,2,2,5,0 cannon,1000000,c,16,0,1,3,0 cannon_cart,54,e,16,0,0,5,0 clone,2000013,e,14,0,0,3,321 dark_prince,27,e,16,0,2,4,0 dart_goblin,40,r,16,0,1,3,0 earthquake,2000014,r,16,0,0,3,0 electro_dragon,63,e,16,1,1,5,0 electro_giant,85,e,15,1,1,7,238 electro_spirit,84,c,16,0,0,1,0 electro_wizard,42,l,16,2,2,4,0 elite_barbarians,43,c,16,1,1,6,0 elixir_collector,1000007,r,16,0,0,6,0 elixir_golem,67,r,15,0,0,3,1670 executioner,45,e,15,0,1,5,186 fire_spirit,31,c,16,0,0,1,0 fireball,2000000,r,16,0,0,4,0 firecracker,64,c,16,1,1,3,0 fisherman,61,l,16,0,0,3,0 flying_machine,57,r,16,0,0,4,0 freeze,2000005,e,14,0,0,4,344 furnace,1000010,r,16,1,1,4,0 giant,3,r,15,0,3,5,2212 giant_skeleton,20,e,16,0,0,6,0 giant_snowball,2000017,c,16,0,1,2,0 goblin_barrel,2000004,e,16,1,1,3,0 goblin_cage,1000012,r,16,1,1,4,0 goblin_curse,2000024,e,14,0,0,2,311 goblin_demolisher,95,r,16,0,0,4,0 goblin_drill,1000013,e,16,1,1,4,0 goblin_gang,41,c,16,0,0,3,0 goblin_giant,60,e,14,0,1,6,331 goblin_hut,1000001,r,16,0,0,4,0 goblin_machine,96,l,13,0,0,5,50 goblins,2,c,16,0,2,2,0 goblinstein,99,k,14,0,0,5,12 golden_knight,74,k,16,0,0,4,0 golem,9,e,16,0,0,8,0 graveyard,2000010,l,16,0,0,5,0 guards,25,e,16,0,0,3,0 heal_spirit,2000016,r,16,0,0,1,0 hog_rider,21,r,16,0,0,4,0 hunter,44,e,16,1,1,4,0 ice_golem,38,r,16,2,2,2,0 ice_spirit,30,c,16,0,1,1,0 ice_wizard,23,l,16,2,2,3,0 inferno_dragon,37,l,14,0,1,4,48 inferno_tower,1000003,r,16,0,0,5,0 knight,0,c,16,3,3,3,0 lava_hound,29,l,16,0,0,7,0 lightning,2000007,e,16,0,0,6,0 little_prince,93,k,16,0,0,3,0 lumberjack,35,l,16,1,1,4,0 magic_archer,62,l,16,2,2,4,0 mega_knight,55,l,16,1,1,7,0 mega_minion,39,r,16,2,2,3,0 mighty_miner,65,k,15,0,0,4,20 miner,32,l,15,0,0,3,21 mini_pekka,18,r,16,2,2,4,0 minion_giant,107,r,16,0,0,4,0 minion_horde,22,c,15,0,1,5,11975 minions,5,c,16,0,0,3,0 mirror,2000006,e,15,1,1,0,201 monk,77,k,16,0,0,5,0 mortar,1000002,c,16,1,1,4,0 mother_witch,83,l,16,0,0,4,0 musketeer,14,r,16,2,3,4,0 night_witch,48,l,16,0,0,4,0 pekka,4,e,16,1,1,7,0 phoenix,87,l,16,0,0,4,0 poison,2000009,e,16,0,0,4,0 prince,16,e,15,0,0,5,210 princess,26,l,16,0,1,3,0 rage,2000002,e,16,0,0,2,0 ram_rider,51,l,16,0,0,5,0 rascals,53,c,16,0,0,5,0 rocket,2000003,r,15,0,0,6,1414 ronin,106,l,14,0,0,5,26 royal_delivery,2000018,c,16,0,0,3,0 royal_ghost,50,l,16,1,1,3,0 royal_giant,24,c,16,1,1,6,0 royal_hogs,59,r,16,1,1,5,0 royal_recruits,47,c,16,1,1,7,0 rune_giant,101,e,15,0,0,4,160 skeleton_army,12,e,16,1,1,3,0 skeleton_barrel,56,c,16,1,1,3,0 skeleton_dragons,80,c,16,0,0,4,0 skeleton_king,69,k,14,0,0,4,11 skeletons,10,c,16,1,1,1,0 sparky,33,l,14,0,0,6,34 spear_goblins,19,c,16,0,0,2,0 spirit_empress,2000025,l,15,0,0,6,25 suspicious_bush,97,r,15,0,0,2,1687 tesla,1000006,c,16,1,1,4,0 the_log,2000011,l,16,0,0,2,0 three_musketeers,28,r,16,0,0,9,0 tombstone,1000009,r,16,2,2,3,0 tornado,2000012,e,16,0,0,3,0 valkyrie,11,r,16,1,3,4,0 vines,2000026,e,15,0,0,3,240 void,2000023,e,16,0,0,5,0 wall_breakers,58,e,16,0,1,2,0 witch,7,e,16,1,1,5,0 wizard,17,r,15,0,3,5,1466 x-bow,1000008,e,15,0,0,6,361 zap,2000008,c,16,1,1,2,0 zappies,52,r,16,0,0,4,0`;

// Decks: cartas|nome|vitória %|partidas
const RANKED = `electro_giant_ev,bowler_hero,baby_dragon_ev,knight,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Knight|59.6|525
x-bow,tesla_ev,archer_queen_ev,knight,fireball,skeletons,electro_spirit,the_log|X-Bow Siege com Archer Queen|55.1|1.9K
cannon,knight_ev,archer_queen_ev,electro_spirit,fireball,the_log,x-bow,skeletons|X-Bow Siege com Cannon|60.3|325
battle_ram_ev,barbarian_king,zap_ev,goblin_demolisher,mother_witch,ronin,royal_ghost,bandit|Battle Ram Bridge Spam com Barbarian King|54.9|1.5K
royal_recruits_ev,barbarian_barrel_hero,goblin_cage_ev,arrows,zappies,royal_hogs,flying_machine,fireball|Royal Hogs Recruits com Fireball|57.7|470
musketeer_ev,balloon_hero,skeletons_ev,giant_snowball,ice_golem,bomb_tower,miner,barbarian_barrel|Balloon Miner Cycle|55.2|995
pekka_ev,barbarian_king,zap_ev,ram_rider,mother_witch,royal_ghost,bandit,barbarian_barrel|PEKKA Ram Rider com Barbarian King|55.1|981
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,barbarian_barrel|Minion Giant Cycle 3.0|53.7|3.5K
executioner_ev,barbarian_king,giant_snowball_ev,ram_rider,ronin,royal_ghost,bomber,freeze|Ram Rider Bridge Spam com Barbarian King|55.0|935
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,barbarians,mother_witch|Bush Bait com Void|55.9|639
goblin_barrel_ev,knight_hero,skeleton_army_ev,princess,dart_goblin,ice_spirit,the_log,inferno_tower|Log Bait com Evo Skeleton Army|53.9|1.9K
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,goblin_demolisher,void,barbarians,ronin,zappies|Skeleton Barrel Bait com Void|65.1|146
barbarians,battle_ram_ev,archer_queen_ev,royal_ghost,bandit,arrows,heal_spirit,elixir_collector|Archer Queen Bridge Spam com Collector|53.8|2.0K
royal_hogs,royal_recruits_ev,archer_queen_ev,goblin_cage,zappies,arrows,electro_spirit,barbarian_barrel|Royal Hogs Recruits com Archer Queen|54.1|1.5K
princess_ev,mighty_miner,cannon_ev,goblins,goblin_barrel,ice_spirit,the_log,rocket|Log Bait com Rocket|66.9|118
wall_breakers,mega_knight_ev,archer_queen_ev,prince,bandit,goblin_gang,arrows,zap|Mega Knight Wall Breakers com Goblin Gang|54.4|997
goblin_giant_ev,electro_wizard_hero,elite_barbarians_ev,zap,sparky,dark_prince,rage,heal_spirit|Goblin Giant Sparky com Elite Barbarians|63.1|157
baby_dragon_ev,ice_wizard_hero,pekka_ev,tornado,lumberjack,freeze,balloon,barbarian_barrel|Lumberloon com Evo PEKKA|56.7|393
elite_barbarians_ev,giant_hero,zap_ev,sparky,electro_wizard,rage,mini_pekka,heal_spirit|Giant Beatdown com Elite Barbarians|62.0|166
witch_ev,bowler_hero,giant_snowball_ev,graveyard,giant,guards,zappies,arrows|Giant Graveyard|53.3|2.0K
inferno_dragon_ev,balloon_hero,baby_dragon_ev,tornado,bowler,lumberjack,barbarian_barrel,freeze|Lumberloon com Evo Inferno Dragon|56.4|401
baby_dragon_ev,mega_minion_hero,zap_ev,lava_hound,minion_giant,void,barbarians,tombstone|Lava Hound com Minion Giant|53.0|3.0K
knight,royal_hogs_ev,archer_queen_ev,fireball,goblin_hut,skeletons,electro_spirit,barbarian_barrel|Royal Hogs 3.1 com Goblin Hut|53.0|2.9K
battle_ram_ev,electro_wizard_hero,royal_ghost_ev,pekka,magic_archer,fireball,bandit,zap|PEKKA Bridge Spam|54.0|982
electro_giant_ev,bowler_hero,baby_dragon_ev,mother_witch,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Mother Witch|54.8|641
minion_horde_ev,giant_hero,zap_ev,sparky,mini_pekka,skeleton_army,arrows,bats|Giant Beatdown com Minion Horde|56.9|325
bowler,electro_giant_ev,archer_queen_ev,lightning,mega_minion,goblin_cage,tornado,barbarian_barrel|E-Giant Beatdown com Lightning|55.9|417
lumberjack,barbarian_king,archer_queen_ev,heal_spirit,ronin,mother_witch,rage,battle_ram|Battle Ram Bridge Spam com Archer Queen|54.7|590
battle_ram_ev,bowler_hero,lumberjack_ev,giant_skeleton,mother_witch,bandit,zappies,arrows|Giant Skeleton Bridge Spam|52.8|2.8K
baby_dragon_ev,mega_minion_hero,zap_ev,lava_hound,balloon,barbarians,fireball,tombstone|Lavaloon|55.7|415
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,cannon_cart,fireball,minions,rascals,barbarian_barrel|Mortar Bait com Minions|57.7|246
ram_rider,mega_knight_ev,archer_queen_ev,void,royal_ghost,bandit,archers,zap|Mega Knight Ram Rider com Archers|58.4|214
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,arrows,rage|Elixir Golem com Rage|55.3|421
barbarians,battle_ram_ev,archer_queen_ev,bandit,heal_spirit,royal_ghost,elixir_collector,rage|Archer Queen Bridge Spam com Rage|62.1|132
goblin_cage_ev,dark_prince_hero,baby_dragon_ev,ice_wizard,electro_giant,lightning,tornado,barbarian_barrel|E-Giant Beatdown com Goblin Cage|55.3|418
royal_hogs,royal_recruits_ev,archer_queen_ev,fireball,goblin_cage,zappies,electro_spirit,barbarian_barrel|Royal Hogs Recruits com Goblin Cage|58.3|206
dark_prince,goblin_barrel_ev,archer_queen_ev,barbarians,bandit,princess,rascals,giant_snowball|Log Bait com Archer Queen|55.1|408
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,goblin_demolisher,void,mother_witch,ronin,zappies|Skeleton Barrel Bait com Ronin|60.9|138
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,mother_witch,zappies|Bush Bait com Skeleton King|52.2|5.5K
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,cannon_cart,fireball,goblin_gang,rascals,the_log|Mortar Bait com Log|56.1|289
cannon,royal_hogs_ev,archer_queen_ev,fire_spirit,royal_delivery,earthquake,the_log,skeletons|Royal Hogs EQ 2.9 com Fire Spirit|54.2|507
witch_ev,bowler_hero,giant_snowball_ev,graveyard,giant,mini_pekka,zappies,arrows|Giant Graveyard com Mini PEKKA|53.8|613
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,cannon_cart,fireball,goblin_gang,rascals,barbarian_barrel|Mortar Bait com Goblin Gang|52.4|2.3K
electro_giant_ev,bowler_hero,baby_dragon_ev,ronin,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Ronin|56.1|271
wizard_ev,mini_pekka_hero,giant_hero,skeletons,heal_spirit,sparky,zap,tornado|Giant Beatdown com Wizard|57.7|194
minion_horde_ev,giant_hero,wizard_ev,elixir_collector,sparky,mini_pekka,dark_prince,rage|Giant Beatdown com Elixir Collector|61.0|123
lumberjack_ev,barbarian_king,wizard_ev,ram_rider,ronin,vines,zap,heal_spirit|Ram Rider Bridge Spam com Wizard|58.5|164
skeleton_army_ev,skeleton_king,inferno_dragon_ev,golem,elixir_golem,night_witch,arrows,rage|Elixir Golem com Inferno Dragon|53.7|577
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,goblin_curse,arrows|Elixir Golem com Void|52.3|2.4K
elite_barbarians_ev,mini_pekka_hero,zap_ev,golem,phoenix,night_witch,bomber,arrows|Golem Night Witch|52.4|1.6K
baby_dragon_ev,electro_wizard_hero,giant_snowball_ev,ram_rider,pekka,lightning,bandit,barbarian_barrel|PEKKA Ram Rider Bridge Spam|52.6|1.1K
skeleton_army_ev,skeleton_king,inferno_dragon_ev,golem,miner,night_witch,goblin_curse,zap|Golem Miner com Skeleton King|52.0|1.8K
goblin_giant_ev,mini_pekka_hero,zap_ev,sparky,dark_prince,electro_wizard,heal_spirit,rage|Goblin Giant Sparky|52.7|689
firecracker_ev,mighty_miner,cannon_ev,hog_rider,earthquake,skeletons,electro_spirit,barbarian_barrel|Hog EQ 2.6 com Barbarian Barrel|52.4|809
battle_ram_ev,electro_wizard_hero,lumberjack_ev,giant_skeleton,bandit,furnace,arrows,heal_spirit|Giant Skeleton Bridge Spam com Furnace|52.4|825
earthquake,royal_hogs_ev,archer_queen_ev,skeletons,ice_spirit,royal_delivery,the_log,cannon|Royal Hogs EQ 2.9|51.2|10.5K
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,wall_breakers,princess,dart_goblin,ice_spirit,cannon|Log Bait com Wall Breakers|51.4|2.4K
battle_ram_ev,barbarian_king,zap_ev,mother_witch,ronin,royal_ghost,hunter,bandit|Battle Ram Bridge Spam com Ronin|51.7|948
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,goblin_curse,rage|Elixir Golem com Void e Rage|51.3|1.8K
goblin_drill_ev,knight_hero,giant_snowball_ev,skeletons,tesla,poison,fire_spirit,goblin_demolisher|Goblin Drill Cycle 2.9|51.0|1.1K
skeleton_barrel_ev,skeleton_king,mortar_ev,goblin_demolisher,void,mother_witch,goblin_gang,zappies|Mortar Bait com Void|50.8|864
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,the_log|Minion Giant Cycle com Log|50.9|595
baby_dragon_ev,mega_minion_hero,zap_ev,barbarians,flying_machine,lava_hound,tombstone,void|Lava Hound com Barbarians|50.8|730
cannon,royal_hogs_ev,archer_queen_ev,electro_spirit,royal_delivery,earthquake,the_log,skeletons|Royal Hogs EQ 2.9 com Electro Spirit|50.4|978
wizard_ev,barbarian_king,zap_ev,ram_rider,void,royal_ghost,bandit,barbarian_barrel|Barbarian King Bridge Spam|50.1|4.7K
cannon_ev,musketeer_hero,skeletons_ev,hog_rider,fireball,ice_golem,ice_spirit,the_log|Hog Cycle 2.6|50.0|2.0K
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,night_witch,arrows,goblin_curse,lightning|Elixir Golem com Lightning|49.7|650
baby_dragon_ev,barbarian_king,knight_ev,ram_rider,void,bomber,skeletons,rage|Ram Rider Bridge Spam com Void|49.8|1.5K
inferno_dragon_ev,mini_pekka_hero,witch_ev,golem,elixir_golem,night_witch,arrows,rage|Golem Beatdown com Witch|49.5|651
firecracker_ev,mighty_miner,tesla_ev,hog_rider,earthquake,skeletons,electro_spirit,the_log|Hog EQ Cycle 2.8 com Log|49.2|722
royal_giant_ev,barbarian_barrel_hero,royal_ghost_ev,hunter,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle 3.0|48.8|1.5K
furnace_ev,ice_wizard_hero,knight_ev,graveyard,poison,goblin_hut,skeletons,barbarian_barrel|Splashyard com Evo Furnace|48.2|869
firecracker_ev,mighty_miner,tesla_ev,hog_rider,earthquake,skeletons,electro_spirit,barbarian_barrel|Hog EQ Cycle com Barbarian Barrel|48.1|1.3K
archers_ev,knight_hero,tesla_ev,x-bow,fireball,skeletons,electro_spirit,the_log|X-Bow 3.0 com Electro Spirit|47.9|1.0K
goblin_giant_ev,barbarian_king,pekka_ev,minions,arrows,vines,rage,fisherman|Goblin Giant Beatdown com Barbarian King|47.6|1.1K
royal_giant_ev,monk,hunter_ev,barbarian_barrel,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle com Monk|47.0|776
goblin_barrel_ev,knight_hero,princess_ev,the_log,goblin_gang,inferno_tower,rocket,ice_spirit|Log Bait clássico|45.9|1.3K
void,goblin_drill_ev,archer_queen_ev,knight,fire_spirit,skeletons,giant_snowball,bomb_tower|Goblin Drill Cycle com Void|45.6|1.4K
giant_snowball_ev,little_prince,goblin_drill_ev,void,knight,skeletons,fire_spirit,bomb_tower|Goblin Drill Cycle com Bomb Tower|44.5|838
knight_ev,little_prince,tesla_ev,graveyard,poison,skeletons,ice_spirit,barbarian_barrel|Graveyard Control com Tesla|42.7|703`;

const RANKED_TOPO = `barbarians,battle_ram_ev,archer_queen_ev,royal_ghost,bandit,arrows,heal_spirit,elixir_collector|Archer Queen Bridge Spam com Collector|55.2|862
cannon,royal_hogs_ev,archer_queen_ev,fire_spirit,skeletons,earthquake,royal_delivery,the_log|Royal Hogs EQ 2.9 com Fire Spirit|62.8|164
tesla_ev,ice_wizard_hero,skeletons_ev,minion_giant,knight,fire_spirit,lightning,barbarian_barrel|Minion Giant Cycle com Tesla|62.8|148
skeletons,knight_ev,archer_queen_ev,bomb_tower,barbarian_barrel,minion_giant,electro_spirit,void|Minion Giant com Archer Queen|57.5|294
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,the_log|Minion Giant Cycle com Log|56.2|397
knight,tesla_ev,archer_queen_ev,x-bow,skeletons,electro_spirit,fireball,the_log|X-Bow Siege com Archer Queen|53.7|1.1K
cannon_ev,little_prince,skeletons_ev,minion_giant,void,knight,fire_spirit,barbarian_barrel|Minion Giant com Void|58.6|232
baby_dragon_ev,dark_prince_hero,goblin_cage_ev,electro_giant,lightning,ice_wizard,tornado,barbarian_barrel|E-Giant Beatdown com Lightning|56.9|320
cannon,royal_hogs_ev,archer_queen_ev,ice_spirit,earthquake,skeletons,the_log,royal_delivery|Royal Hogs EQ 2.9|52.9|3.1K
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,barbarian_barrel|Minion Giant Cycle 3.0|53.2|1.7K
knight,tesla_ev,archer_queen_ev,the_log,void,x-bow,electro_spirit,skeletons|X-Bow Siege com Void|60.1|178
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,fireball,skeletons,barbarian_barrel|Minion Giant Cycle com Fireball|66.3|95
pekka_ev,barbarian_king,zap_ev,ram_rider,mother_witch,royal_ghost,barbarian_barrel,bandit|PEKKA Ram Rider com Barbarian King|59.9|152
fireball,royal_hogs_ev,archer_queen_ev,knight,goblin_hut,skeletons,electro_spirit,barbarian_barrel|Royal Hogs 3.1 com Goblin Hut|54.2|493
dark_prince,goblin_barrel_ev,archer_queen_ev,barbarians,bandit,princess,rascals,giant_snowball|Log Bait com Archer Queen|58.4|166
battle_ram_ev,barbarian_king,zap_ev,royal_ghost,ronin,mother_witch,bandit,goblin_demolisher|Battle Ram Bridge Spam com Barbarian King|53.6|524
ice_golem,tesla_ev,archer_queen_ev,x-bow,skeletons,fire_spirit,fireball,the_log|X-Bow Siege com Fire Spirit|55.5|254
ram_rider,mega_knight_ev,archer_queen_ev,void,royal_ghost,bandit,archers,zap|Mega Knight Ram Rider com Archers|54.6|273
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,cannon,wall_breakers,dart_goblin,ice_spirit,princess|Log Bait com Wall Breakers|53.2|451
witch_ev,skeleton_king,skeleton_army_ev,arrows,elixir_golem,void,rage,night_witch|Elixir Golem com Rage|54.8|241
cannon_ev,mighty_miner,princess_ev,the_log,void,goblin_barrel,ice_spirit,skeletons|Log Bait com Void|58.9|95
knight_ev,little_prince,tesla_ev,skeletons,ice_spirit,graveyard,poison,barbarian_barrel|Graveyard Control com Tesla|55.2|174
skeleton_barrel_ev,skeleton_king,barbarians_ev,suspicious_bush,goblin_demolisher,void,mother_witch,zappies|Bush Bait com Barbarians|55.9|145
goblin_drill_ev,knight_hero,giant_snowball_ev,fire_spirit,tesla,goblin_demolisher,void,skeletons|Goblin Drill Cycle com Void|57.5|106
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,barbarians,mother_witch|Bush Bait com Void|52.8|417
giant_snowball_ev,barbarian_king,executioner_ev,bandit,royal_ghost,void,barbarian_barrel,ram_rider|Barbarian King Bridge Spam com Executioner|55.1|136
goblin_drill_ev,knight_hero,giant_snowball_ev,void,bomber,fire_spirit,skeletons,tesla|Goblin Drill Cycle com Bomber|55.1|138
goblin_drill_ev,knight_hero,giant_snowball_ev,bomber,void,fire_spirit,skeletons,cannon|Goblin Drill Cycle com Knight|56.7|97
electro_giant_ev,bowler_hero,baby_dragon_ev,knight,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Knight|53.6|209
lumberjack_ev,mini_pekka_hero,zap_ev,golem,phoenix,night_witch,bomber,arrows|Golem Night Witch com Lumberjack|57.0|86
archers_ev,knight_hero,tesla_ev,fireball,x-bow,electro_spirit,the_log,skeletons|X-Bow 3.0 com Electro Spirit|53.0|202
x-bow,cannon_ev,archer_queen_ev,fireball,ice_golem,fire_spirit,skeletons,the_log|X-Bow Siege com Fireball|53.6|140
wall_breakers,mega_knight_ev,archer_queen_ev,prince,bandit,arrows,goblin_gang,zap|Mega Knight Wall Breakers com Goblin Gang|52.4|225
royal_ghost_ev,barbarian_king,zap_ev,ram_rider,void,barbarian_barrel,bandit,mother_witch|Barbarian King Bridge Spam com Mother Witch|52.4|229
barbarian_barrel,royal_recruits_ev,archer_queen_ev,royal_hogs,arrows,goblin_cage,electro_spirit,zappies|Royal Hogs Recruits com Archer Queen|51.1|607
baby_dragon_ev,bowler_hero,electro_giant_ev,guards,lightning,tornado,barbarian_barrel,goblin_hut|E-Giant Beatdown com Guards|52.8|127
baby_dragon_ev,barbarian_king,zap_ev,golem,night_witch,ronin,bomber,arrows|Golem Beatdown com Barbarian King|51.7|234
ram_rider,mega_knight_ev,archer_queen_ev,void,royal_ghost,bandit,heal_spirit,rage|Mega Knight Ram Rider com Heal Spirit|52.3|149
baby_dragon_ev,barbarian_king,knight_ev,ram_rider,void,bomber,skeletons,rage|Ram Rider Bridge Spam com Void|50.8|908
royal_giant_ev,barbarian_barrel_hero,royal_ghost_ev,hunter,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle 3.0|50.8|595
knight,tesla_ev,archer_queen_ev,fire_spirit,skeletons,fireball,the_log,x-bow|X-Bow Siege com Tesla|51.8|137
giant_snowball_ev,bowler_hero,witch_ev,giant,arrows,graveyard,zappies,guards|Giant Graveyard|50.7|527
archers_ev,bowler_hero,giant_snowball_ev,giant,graveyard,zappies,barbarians,arrows|Giant Graveyard com Barbarians|51.2|217
skeleton_army_ev,skeleton_king,inferno_dragon_ev,zap,golem,night_witch,goblin_curse,miner|Golem Miner com Skeleton King|50.9|277
inferno_dragon_ev,balloon_hero,barbarians_ev,miner,lava_hound,void,skeleton_dragons,arrows|Lavaloon com Barbarians|50.9|281
royal_ghost_ev,electro_wizard_hero,battle_ram_ev,fireball,bandit,magic_archer,pekka,zap|PEKKA Bridge Spam|50.8|130
skeletons,royal_hogs_ev,archer_queen_ev,the_log,royal_delivery,ice_spirit,earthquake,bomb_tower|Royal Hogs EQ com Bomb Tower|50.3|292
goblin_barrel_ev,knight_hero,skeleton_army_ev,ice_spirit,rocket,the_log,princess,inferno_tower|Log Bait com Rocket|50.2|460
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,mother_witch,zappies|Bush Bait com Skeleton King|50.0|1.1K
musketeer_ev,balloon_hero,skeletons_ev,miner,bomb_tower,giant_snowball,barbarian_barrel,ice_golem|Balloon Miner Cycle|49.7|185
minion_horde_ev,giant_hero,zap_ev,bats,mini_pekka,arrows,skeleton_army,sparky|Giant Beatdown com Minion Horde|49.7|322
lumberjack_ev,barbarian_king,wizard_ev,ram_rider,void,royal_ghost,heal_spirit,giant_snowball|Ram Rider Bridge Spam com Barbarian King|49.1|159
giant_snowball_ev,bowler_hero,witch_ev,giant,graveyard,mini_pekka,zappies,arrows|Giant Graveyard com Mini PEKKA|49.1|159
electro_giant_ev,bowler_hero,baby_dragon_ev,barbarian_barrel,goblin_hut,lightning,hunter,tornado|E-Giant Beatdown com Hunter|49.5|467
giant_snowball_ev,electro_wizard_hero,baby_dragon_ev,bandit,pekka,ram_rider,lightning,barbarian_barrel|PEKKA Ram Rider Bridge Spam|49.5|636
bowler,electro_giant_ev,archer_queen_ev,mega_minion,lightning,goblin_cage,tornado,barbarian_barrel|E-Giant Beatdown com Bowler|48.7|154
skeletons,royal_hogs_ev,archer_queen_ev,earthquake,royal_delivery,cannon,the_log,electro_spirit|Royal Hogs EQ 2.9 com Electro Spirit|48.9|223
electro_giant_ev,mighty_miner,skeleton_barrel_ev,goblin_gang,suspicious_bush,fireball,minions,dart_goblin|E-Giant Beatdown com Mighty Miner|48.4|184
wizard_ev,barbarian_king,zap_ev,ram_rider,void,royal_ghost,bandit,barbarian_barrel|Barbarian King Bridge Spam|49.2|701
void,goblin_drill_ev,archer_queen_ev,knight,fire_spirit,skeletons,giant_snowball,bomb_tower|Goblin Drill Cycle com Archer Queen|49.0|500
goblin_barrel_ev,knight_hero,skeleton_army_ev,cannon,princess,ice_spirit,dart_goblin,the_log|Log Bait com Cannon|48.6|276
goblin_barrel_ev,knight_hero,princess_ev,the_log,goblin_gang,inferno_tower,rocket,ice_spirit|Log Bait clássico|47.5|141
elite_barbarians_ev,mini_pekka_hero,zap_ev,golem,phoenix,night_witch,bomber,arrows|Golem Night Witch|48.0|256
tesla_ev,knight_hero,princess_ev,electro_spirit,skeletons,the_log,goblin_barrel,rocket|Log Bait com Electro Spirit|47.7|235
giant_snowball_ev,little_prince,goblin_drill_ev,void,knight,skeletons,fire_spirit,bomb_tower|Goblin Drill Cycle com Bomb Tower|48.8|823
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,arrows,goblin_curse|Elixir Golem com Void|47.9|407
royal_giant_ev,monk,hunter_ev,fireball,skeletons,barbarian_barrel,fisherman,electro_spirit|Royal Giant Cycle com Monk|47.3|277
royal_recruits_ev,golden_knight,goblin_cage_ev,royal_hogs,flying_machine,zappies,barbarian_barrel,arrows|Royal Hogs Recruits com Golden Knight|46.4|194
battle_ram_ev,barbarian_king,zap_ev,hunter,mother_witch,ronin,royal_ghost,bandit|Battle Ram Bridge Spam com Ronin|46.2|184
skeleton_barrel_ev,skeleton_king,mortar_ev,goblin_demolisher,void,mother_witch,goblin_gang,zappies|Mortar Bait com Void|46.7|261
baby_dragon_ev,mega_minion_hero,zap_ev,lava_hound,minion_giant,void,barbarians,tombstone|Lava Hound com Minion Giant|48.4|1.2K
goblin_barrel_ev,knight_hero,skeleton_army_ev,princess,dart_goblin,ice_spirit,the_log,inferno_tower|Log Bait com Evo Skeleton Army|46.6|320
skeleton_army_ev,skeleton_king,wizard_ev,elixir_golem,void,night_witch,goblin_curse,arrows|Elixir Golem com Evo Wizard|46.6|350
ram_rider,mega_knight_ev,archer_queen_ev,electro_spirit,royal_ghost,bandit,void,rage|Mega Knight Ram Rider com Void|45.9|290
goblin_giant_ev,barbarian_king,pekka_ev,fisherman,vines,minions,arrows,rage|Goblin Giant Beatdown com Barbarian King|44.1|188
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,night_witch,void,rage,goblin_curse|Elixir Golem com Void e Rage|44.4|270
firecracker_ev,mighty_miner,tesla_ev,electro_spirit,skeletons,hog_rider,earthquake,barbarian_barrel|Hog EQ Cycle com Barbarian Barrel|44.3|273
tesla_ev,mighty_miner,firecracker_ev,earthquake,hog_rider,electro_spirit,the_log,skeletons|Hog EQ Cycle 2.8 com Log|42.4|229
inferno_dragon_ev,knight_hero,baby_dragon_ev,balloon,bowler,barbarian_barrel,freeze,tornado|Balloon Freeze|41.9|215
skeletons_ev,musketeer_hero,cannon_ev,hog_rider,ice_spirit,the_log,ice_golem,fireball|Hog Cycle 2.6|46.1|747`;

const RANKED_POP = `earthquake,royal_hogs_ev,archer_queen_ev,skeletons,ice_spirit,royal_delivery,the_log,cannon|Royal Hogs EQ 2.9|51.2|10.5K
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,mother_witch,zappies|Bush Bait com Skeleton King|52.2|5.5K
wizard_ev,barbarian_king,zap_ev,ram_rider,void,royal_ghost,bandit,barbarian_barrel|Barbarian King Bridge Spam|50.1|4.7K
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,barbarian_barrel|Minion Giant Cycle 3.0|53.7|3.5K
baby_dragon_ev,mega_minion_hero,zap_ev,lava_hound,minion_giant,void,barbarians,tombstone|Lava Hound com Minion Giant|53.0|3.0K
knight,royal_hogs_ev,archer_queen_ev,fireball,goblin_hut,skeletons,electro_spirit,barbarian_barrel|Royal Hogs 3.1 com Goblin Hut|53.0|2.9K
battle_ram_ev,bowler_hero,lumberjack_ev,giant_skeleton,mother_witch,bandit,zappies,arrows|Giant Skeleton Bridge Spam|52.8|2.8K
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,wall_breakers,princess,dart_goblin,ice_spirit,cannon|Log Bait com Wall Breakers|51.4|2.4K
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,goblin_curse,arrows|Elixir Golem com Void|52.3|2.4K
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,cannon_cart,fireball,goblin_gang,rascals,barbarian_barrel|Mortar Bait com Goblin Gang|52.4|2.3K
barbarians,battle_ram_ev,archer_queen_ev,royal_ghost,bandit,arrows,heal_spirit,elixir_collector|Archer Queen Bridge Spam com Collector|53.8|2.0K
cannon_ev,musketeer_hero,skeletons_ev,hog_rider,fireball,ice_golem,ice_spirit,the_log|Hog Cycle 2.6|50.0|2.0K
witch_ev,bowler_hero,giant_snowball_ev,graveyard,giant,guards,zappies,arrows|Giant Graveyard|53.3|2.0K
x-bow,tesla_ev,archer_queen_ev,knight,fireball,skeletons,electro_spirit,the_log|X-Bow Siege com Archer Queen|55.1|1.9K
goblin_barrel_ev,knight_hero,skeleton_army_ev,princess,dart_goblin,ice_spirit,the_log,inferno_tower|Log Bait com Evo Skeleton Army|53.9|1.9K
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,goblin_curse,rage|Elixir Golem com Void e Rage|51.3|1.8K
skeleton_army_ev,skeleton_king,inferno_dragon_ev,golem,miner,night_witch,goblin_curse,zap|Golem Miner com Skeleton King|52.0|1.8K
elite_barbarians_ev,mini_pekka_hero,zap_ev,golem,phoenix,night_witch,bomber,arrows|Golem Night Witch|52.4|1.6K
battle_ram_ev,barbarian_king,zap_ev,goblin_demolisher,mother_witch,ronin,royal_ghost,bandit|Battle Ram Bridge Spam com Barbarian King|54.9|1.5K
baby_dragon_ev,barbarian_king,knight_ev,ram_rider,void,bomber,skeletons,rage|Ram Rider Bridge Spam com Void|49.8|1.5K
royal_hogs,royal_recruits_ev,archer_queen_ev,goblin_cage,zappies,arrows,electro_spirit,barbarian_barrel|Royal Hogs Recruits com Archer Queen|54.1|1.5K
royal_giant_ev,barbarian_barrel_hero,royal_ghost_ev,hunter,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle 3.0|48.8|1.5K
void,goblin_drill_ev,archer_queen_ev,knight,fire_spirit,skeletons,giant_snowball,bomb_tower|Goblin Drill Cycle com Void|45.6|1.4K
goblin_barrel_ev,knight_hero,princess_ev,the_log,goblin_gang,inferno_tower,rocket,ice_spirit|Log Bait clássico|45.9|1.3K
firecracker_ev,mighty_miner,tesla_ev,hog_rider,earthquake,skeletons,electro_spirit,barbarian_barrel|Hog EQ Cycle com Barbarian Barrel|48.1|1.3K
goblin_drill_ev,knight_hero,giant_snowball_ev,skeletons,tesla,poison,fire_spirit,goblin_demolisher|Goblin Drill Cycle 2.9|51.0|1.1K
baby_dragon_ev,electro_wizard_hero,giant_snowball_ev,ram_rider,pekka,lightning,bandit,barbarian_barrel|PEKKA Ram Rider Bridge Spam|52.6|1.1K
goblin_giant_ev,barbarian_king,pekka_ev,minions,arrows,vines,rage,fisherman|Goblin Giant Beatdown com Barbarian King|47.6|1.1K
archers_ev,knight_hero,tesla_ev,x-bow,fireball,skeletons,electro_spirit,the_log|X-Bow 3.0 com Electro Spirit|47.9|1.0K
wall_breakers,mega_knight_ev,archer_queen_ev,prince,bandit,goblin_gang,arrows,zap|Mega Knight Wall Breakers com Goblin Gang|54.4|997
musketeer_ev,balloon_hero,skeletons_ev,giant_snowball,ice_golem,bomb_tower,miner,barbarian_barrel|Balloon Miner Cycle|55.2|995
battle_ram_ev,electro_wizard_hero,royal_ghost_ev,pekka,magic_archer,fireball,bandit,zap|PEKKA Bridge Spam|54.0|982
pekka_ev,barbarian_king,zap_ev,ram_rider,mother_witch,royal_ghost,bandit,barbarian_barrel|PEKKA Ram Rider com Barbarian King|55.1|981
cannon,royal_hogs_ev,archer_queen_ev,electro_spirit,royal_delivery,earthquake,the_log,skeletons|Royal Hogs EQ 2.9 com Electro Spirit|50.4|978
battle_ram_ev,barbarian_king,zap_ev,mother_witch,ronin,royal_ghost,hunter,bandit|Battle Ram Bridge Spam com Ronin|51.7|948
executioner_ev,barbarian_king,giant_snowball_ev,ram_rider,ronin,royal_ghost,bomber,freeze|Ram Rider Bridge Spam com Barbarian King|55.0|935
furnace_ev,ice_wizard_hero,knight_ev,graveyard,poison,goblin_hut,skeletons,barbarian_barrel|Splashyard com Evo Furnace|48.2|869
skeleton_barrel_ev,skeleton_king,mortar_ev,goblin_demolisher,void,mother_witch,goblin_gang,zappies|Mortar Bait com Void|50.8|864
giant_snowball_ev,little_prince,goblin_drill_ev,void,knight,skeletons,fire_spirit,bomb_tower|Goblin Drill Cycle com Bomb Tower|44.5|838
battle_ram_ev,electro_wizard_hero,lumberjack_ev,giant_skeleton,bandit,furnace,arrows,heal_spirit|Giant Skeleton Bridge Spam com Furnace|52.4|825
firecracker_ev,mighty_miner,cannon_ev,hog_rider,earthquake,skeletons,electro_spirit,barbarian_barrel|Hog EQ 2.6 com Barbarian Barrel|52.4|809
royal_giant_ev,monk,hunter_ev,barbarian_barrel,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle com Monk|47.0|776
baby_dragon_ev,mega_minion_hero,zap_ev,barbarians,flying_machine,lava_hound,tombstone,void|Lava Hound com Barbarians|50.8|730
firecracker_ev,mighty_miner,tesla_ev,hog_rider,earthquake,skeletons,electro_spirit,the_log|Hog EQ Cycle 2.8 com Log|49.2|722
knight_ev,little_prince,tesla_ev,graveyard,poison,skeletons,ice_spirit,barbarian_barrel|Graveyard Control com Tesla|42.7|703
goblin_giant_ev,mini_pekka_hero,zap_ev,sparky,dark_prince,electro_wizard,heal_spirit,rage|Goblin Giant Sparky|52.7|689
inferno_dragon_ev,mini_pekka_hero,witch_ev,golem,elixir_golem,night_witch,arrows,rage|Golem Beatdown com Witch|49.5|651
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,night_witch,arrows,goblin_curse,lightning|Elixir Golem com Lightning|49.7|650
electro_giant_ev,bowler_hero,baby_dragon_ev,mother_witch,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Mother Witch|54.8|641
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,barbarians,mother_witch|Bush Bait com Void|55.9|639
witch_ev,bowler_hero,giant_snowball_ev,graveyard,giant,mini_pekka,zappies,arrows|Giant Graveyard com Mini PEKKA|53.8|613
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,the_log|Minion Giant Cycle com Log|50.9|595
lumberjack,barbarian_king,archer_queen_ev,heal_spirit,ronin,mother_witch,rage,battle_ram|Battle Ram Bridge Spam com Archer Queen|54.7|590
electro_giant_ev,bowler_hero,baby_dragon_ev,lightning,hunter,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Hunter|51.4|587
wizard_ev,barbarian_king,lumberjack_ev,ram_rider,void,royal_ghost,giant_snowball,heal_spirit|Ram Rider Bridge Spam com Wizard|53.2|586
skeleton_army_ev,skeleton_king,inferno_dragon_ev,golem,elixir_golem,night_witch,arrows,rage|Elixir Golem com Inferno Dragon|53.7|577
ram_rider,barbarian_king,archer_queen_ev,void,royal_ghost,bandit,skeletons,barbarian_barrel|Barbarian King Bridge Spam com Archer Queen|48.4|535
inferno_dragon_ev,knight_hero,baby_dragon_ev,balloon,bowler,barbarian_barrel,freeze,tornado|Balloon Freeze|51.7|534
electro_giant_ev,bowler_hero,baby_dragon_ev,knight,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Knight|59.6|525
cannon,royal_hogs_ev,archer_queen_ev,fire_spirit,royal_delivery,earthquake,the_log,skeletons|Royal Hogs EQ 2.9 com Fire Spirit|54.2|507`;

const CROWN = `earthquake,royal_hogs_ev,archer_queen_ev,skeletons,ice_spirit,royal_delivery,the_log,bomb_tower|Royal Hogs EQ com Bomb Tower|66.8|223
knight,royal_hogs_ev,archer_queen_ev,fireball,goblin_hut,skeletons,electro_spirit,barbarian_barrel|Royal Hogs 3.1 com Goblin Hut|61.1|457
battle_ram_ev,bowler_hero,lumberjack_ev,giant_skeleton,mother_witch,bandit,zappies,arrows|Giant Skeleton Bridge Spam|57.1|1.0K
pekka_ev,barbarian_king,zap_ev,ram_rider,mother_witch,royal_ghost,bandit,barbarian_barrel|PEKKA Ram Rider com Barbarian King|69.7|99
skeleton_barrel_ev,skeleton_king,skeleton_army_ev,suspicious_bush,goblin_demolisher,void,mother_witch,zappies|Bush Bait com Skeleton King|55.8|1.3K
wizard_ev,barbarian_king,zap_ev,ram_rider,royal_ghost,guards,bats,electro_spirit|Ram Rider Bridge Spam com Barbarian King|65.5|113
barbarians,battle_ram_ev,archer_queen_ev,royal_ghost,bandit,arrows,heal_spirit,elixir_collector|Archer Queen Bridge Spam com Collector|59.9|212
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,barbarian_barrel|Minion Giant Cycle 3.0|56.2|489
elite_barbarians_ev,mini_pekka_hero,zap_ev,golem,bomber,night_witch,phoenix,arrows|Golem Night Witch|60.5|157
skeleton_army_ev,skeleton_king,inferno_dragon_ev,golem,miner,night_witch,zap,goblin_curse|Golem Miner com Skeleton King|63.8|105
executioner_ev,barbarian_king,giant_snowball_ev,ram_rider,ronin,royal_ghost,bomber,freeze|Ram Rider Bridge Spam com Executioner|58.5|205
wizard_ev,barbarian_king,zap_ev,ram_rider,royal_ghost,bandit,vines,heal_spirit|Barbarian King Bridge Spam com Vines|60.0|155
skeleton_barrel_ev,goblins_hero,royal_ghost_ev,dart_goblin,rascals,suspicious_bush,rocket,the_log|Bush Bait com Rascals|67.6|71
baby_dragon_ev,mega_minion_hero,zap_ev,barbarians,tombstone,fireball,lava_hound,balloon|Lavaloon|69.4|62
bats_ev,ice_wizard_hero,cannon_ev,minion_giant,knight,goblins,lightning,the_log|Minion Giant Cycle com Goblins|65.4|81
cannon,royal_hogs_ev,archer_queen_ev,goblins,ice_spirit,the_log,earthquake,royal_delivery|Royal Hogs EQ com Goblins|71.7|53
battle_ram_ev,barbarian_king,zap_ev,mother_witch,ronin,royal_ghost,hunter,bandit|Battle Ram Bridge Spam com Ronin|57.3|220
cannon_ev,ice_wizard_hero,bats_ev,minion_giant,knight,lightning,skeletons,the_log|Minion Giant Cycle com Log|56.1|280
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,bomb_tower,dart_goblin,princess,electro_spirit,wall_breakers|Log Bait com Electro Spirit|63.5|74
battle_ram_ev,barbarian_king,lumberjack_ev,mother_witch,bandit,zappies,arrows,heal_spirit|Barbarian King Bridge Spam com Heal Spirit|64.2|67
wizard_ev,barbarian_king,zap_ev,ram_rider,void,royal_ghost,bandit,barbarian_barrel|Barbarian King Bridge Spam|56.8|183
royal_giant_ev,barbarian_barrel_hero,royal_ghost_ev,hunter,fisherman,fireball,skeletons,electro_spirit|Royal Giant Cycle 3.0|59.3|108
barbarians,lumberjack_ev,archer_queen_ev,royal_ghost,bandit,battle_ram,heal_spirit,mother_witch|Archer Queen Bridge Spam com Lumberjack|63.8|58
skeletons_ev,musketeer_hero,cannon_ev,fireball,ice_golem,ice_spirit,hog_rider,the_log|Hog Cycle 2.6|56.7|150
battle_ram_ev,barbarian_king,zap_ev,ronin,royal_ghost,hunter,electro_wizard,bandit|Battle Ram Bridge Spam com Barbarian King|57.7|111
battle_ram_ev,electro_wizard_hero,lumberjack_ev,giant_skeleton,furnace,bandit,arrows,mother_witch|Giant Skeleton Bridge Spam com Mother Witch|67.5|40
electro_giant_ev,bowler_hero,baby_dragon_ev,knight,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Knight|57.4|115
knight,royal_hogs_ev,archer_queen_ev,fireball,goblin_hut,skeletons,electro_spirit,the_log|Royal Hogs com Log|60.3|73
bats_ev,ice_wizard_hero,cannon_ev,knight,skeletons,barbarian_barrel,fireball,minion_giant|Minion Giant Cycle com Fireball|58.0|100
void,goblin_drill_ev,archer_queen_ev,knight,fire_spirit,skeletons,giant_snowball,bomb_tower|Goblin Drill Cycle com Void|57.0|107
musketeer_ev,balloon_hero,skeletons_ev,giant_snowball,miner,bomb_tower,barbarian_barrel,ice_golem|Balloon Miner Cycle|56.5|108
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,wall_breakers,princess,dart_goblin,ice_spirit,cannon|Log Bait com Wall Breakers|52.6|580
baby_dragon_ev,ice_wizard_hero,knight_ev,graveyard,tornado,barbarian_barrel,poison,tombstone|Splashyard|62.8|43
berserker,royal_hogs_ev,archer_queen_ev,royal_ghost,fireball,goblin_hut,electro_spirit,barbarian_barrel|Royal Hogs com Royal Ghost|54.7|150
earthquake,royal_hogs_ev,archer_queen_ev,ice_spirit,royal_delivery,the_log,berserker,bomb_tower|Royal Hogs EQ com Berserker|59.6|57
royal_ghost_ev,barbarian_king,lumberjack_ev,zappies,arrows,mother_witch,heal_spirit,ram_rider|Ram Rider Bridge Spam com Lumberjack|56.7|90
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,goblin_gang,rascals,cannon_cart,fireball,barbarian_barrel|Mortar Bait com Goblin Gang|52.2|496
earthquake,royal_hogs_ev,archer_queen_ev,skeletons,ice_spirit,royal_delivery,the_log,cannon|Royal Hogs EQ 2.9|51.8|902
goblin_barrel_ev,knight_hero,skeleton_army_ev,inferno_tower,dart_goblin,the_log,ice_spirit,princess|Log Bait com Evo Skeleton Army|55.1|89
witch_ev,bowler_hero,giant_snowball_ev,graveyard,giant,guards,zappies,arrows|Giant Graveyard|51.7|375
earthquake,royal_hogs_ev,archer_queen_ev,fire_spirit,skeletons,royal_delivery,the_log,cannon|Royal Hogs EQ 2.9 com Fire Spirit|53.8|91
witch_ev,bowler_hero,giant_snowball_ev,graveyard,zappies,giant,arrows,mini_pekka|Giant Graveyard com Mini PEKKA|53.3|105
princess_ev,knight_hero,goblin_barrel_ev,ice_spirit,goblin_gang,inferno_tower,rocket,the_log|Log Bait clássico|51.9|104
cannon_ev,mighty_miner,firecracker_ev,skeletons,hog_rider,electro_spirit,earthquake,barbarian_barrel|Hog EQ 2.6 com Barbarian Barrel|51.4|109
cannon,royal_hogs_ev,archer_queen_ev,skeletons,electro_spirit,the_log,earthquake,royal_delivery|Royal Hogs EQ 2.9 com Electro Spirit|50.5|99
battle_ram_ev,electro_wizard_hero,lumberjack_ev,giant_skeleton,bandit,furnace,arrows,heal_spirit|Giant Skeleton Bridge Spam com Furnace|50.0|480
baby_dragon_ev,mega_minion_hero,zap_ev,lava_hound,minion_giant,void,barbarians,tombstone|Lava Hound com Minion Giant|49.8|255
electro_giant_ev,bowler_hero,baby_dragon_ev,lightning,hunter,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Hunter|49.4|174
goblin_cage_ev,dark_prince_hero,baby_dragon_ev,ice_wizard,electro_giant,lightning,tornado,barbarian_barrel|E-Giant Beatdown com Goblin Cage|47.7|88
electro_giant_ev,bowler_hero,baby_dragon_ev,mother_witch,lightning,goblin_hut,tornado,barbarian_barrel|E-Giant Beatdown com Mother Witch|48.3|265
tesla_ev,mighty_miner,firecracker_ev,hog_rider,electro_spirit,barbarian_barrel,skeletons,earthquake|Hog EQ Cycle com Barbarian Barrel|47.4|154
goblin_drill_ev,knight_hero,giant_snowball_ev,skeletons,tesla,poison,goblin_demolisher,fire_spirit|Goblin Drill Cycle 2.9|47.4|171
archers_ev,knight_hero,tesla_ev,skeletons,electro_spirit,x-bow,fireball,the_log|X-Bow 3.0 com Electro Spirit|47.0|149
knight_ev,little_prince,tesla_ev,graveyard,poison,barbarian_barrel,skeletons,ice_spirit|Graveyard Control com Tesla|45.9|109
skeleton_barrel_ev,berserker_hero,mortar_ev,ronin,fireball,minions,rascals,barbarian_barrel|Mortar Bait com Ronin|46.8|154
skeleton_army_ev,skeleton_king,witch_ev,elixir_golem,void,night_witch,goblin_curse,rage|Elixir Golem com Void e Rage|46.7|229
goblin_barrel_ev,valkyrie_hero,skeleton_army_ev,tesla,dart_goblin,princess,wall_breakers,ice_spirit|Log Bait com Tesla|44.3|131
furnace_ev,ice_wizard_hero,knight_ev,graveyard,poison,goblin_hut,skeletons,barbarian_barrel|Splashyard com Evo Furnace|45.1|235
skeleton_barrel_ev,ice_wizard_hero,mortar_ev,cannon_cart,fireball,goblin_gang,rascals,the_log|Mortar Bait com Log|43.0|149
firecracker_ev,mighty_miner,tesla_ev,hog_rider,earthquake,skeletons,electro_spirit,the_log|Hog EQ Cycle 2.8 com Log|42.3|175`;

// Guerra de clãs (também 4 decks sem repetir carta)
const GUERRA = `cannon,royal_hogs_ev,archer_queen_ev,skeletons,ice_spirit,earthquake,royal_delivery,the_log|Royal Hogs EQ 2.9|64.3|3.4K
mortar_ev,ice_wizard_hero,skeleton_barrel_ev,cannon_cart,rascals,goblin_gang,fireball,barbarian_barrel|Mortar Bait com Goblin Gang|63.0|7.4K
minion_horde_ev,sparky,tesla_ev,giant_skeleton,skeleton_army,goblin_barrel,clone,arrows|Giant Skeleton Sparky Clone|64.6|760
battle_ram_ev,electro_wizard_hero,royal_ghost_ev,pekka,bandit,minions,poison,zap|PEKKA Bridge Spam com Minions|67.5|335
princess_ev,valkyrie_hero,goblin_barrel_ev,inferno_tower,goblin_gang,ice_spirit,rocket,the_log|Log Bait com Hero Valkyrie|65.6|1.8K
battle_ram_ev,electro_wizard_hero,royal_ghost_ev,pekka,magic_archer,bandit,fireball,zap|PEKKA Bridge Spam|63.1|1.9K
witch_ev,bowler_hero,giant_snowball_ev,giant,mini_pekka,minions,graveyard,arrows|Giant Graveyard com Mini PEKKA|63.5|1.2K
electro_dragon_ev,golem,inferno_dragon_ev,elixir_collector,barbarians,lumberjack,battle_healer,tornado|Golem Healer com Collector|67.0|315
mortar_ev,ice_wizard_hero,skeleton_barrel_ev,cannon_cart,rascals,minions,fireball,barbarian_barrel|Mortar Bait com Minions|62.5|2.3K
lumberjack_ev,bowler_hero,battle_ram_ev,giant_skeleton,mother_witch,zappies,bandit,arrows|Giant Skeleton Bridge Spam|61.8|5.8K
inferno_dragon_ev,skeleton_king,skeleton_army_ev,golem,night_witch,miner,goblin_curse,zap|Golem Miner com Skeleton King|61.3|1.9K
skeleton_army_ev,valkyrie_hero,goblin_barrel_ev,inferno_tower,princess,dart_goblin,ice_spirit,the_log|Log Bait com Inferno Tower e Valkyrie|68.2|537
goblin_giant_ev,mini_pekka_hero,zap_ev,sparky,electro_wizard,dark_prince,rage,heal_spirit|Goblin Giant Sparky|61.8|885
royal_ghost_ev,goblins_hero,skeleton_barrel_ev,rascals,dart_goblin,suspicious_bush,rocket,the_log|Bush Bait com Rascals|67.3|850
goblin_hut,royal_hogs_ev,archer_queen_ev,knight,skeletons,electro_spirit,fireball,barbarian_barrel|Royal Hogs 3.1 com Goblin Hut|62.7|1.0K
skeleton_army_ev,knight_hero,goblin_barrel_ev,inferno_tower,princess,dart_goblin,ice_spirit,the_log|Log Bait com Evo Skeleton Army|63.7|4.3K
elite_barbarians_ev,ice_golem_hero,royal_ghost_ev,three_musketeers,elixir_collector,bandit,zap,heal_spirit|Three Musketeers E-Barbs|65.1|292
tesla_ev,mighty_miner,firecracker_ev,hog_rider,skeletons,ice_spirit,earthquake,barbarian_barrel|Hog EQ com Ice Spirit e Barril|64.0|589
elite_barbarians_ev,giant_hero,witch_ev,elixir_collector,mini_pekka,arrows,rage,heal_spirit|Hero Giant E-Barbs|64.2|461
witch_ev,bowler_hero,giant_snowball_ev,giant,zappies,guards,graveyard,arrows|Giant Graveyard|60.4|3.2K
inferno_dragon_ev,mega_knight,skeleton_barrel_ev,miner,goblin_gang,spear_goblins,bats,zap|Mega Knight Miner Bait com Evo Inferno|65.6|404
witch_ev,mini_pekka_hero,baby_dragon_ev,golem,elixir_collector,berserker,vines,barbarian_barrel|Golem Evo Witch com Baby Dragon|68.2|217
lumberjack_ev,electro_wizard_hero,battle_ram_ev,giant_skeleton,furnace,bandit,arrows,heal_spirit|Giant Skeleton Bridge Spam com Furnace|60.6|6.0K
cannon,royal_hogs_ev,archer_queen_ev,skeletons,electro_spirit,earthquake,royal_delivery,the_log|Royal Hogs EQ 2.9 com Electro Spirit|67.2|415
tesla_ev,mighty_miner,firecracker_ev,hog_rider,skeletons,electro_spirit,earthquake,barbarian_barrel|Hog EQ Cycle com Barbarian Barrel|60.0|3.5K
lumberjack_ev,bowler_hero,battle_ram_ev,giant_skeleton,zappies,furnace,bandit,arrows|Giant Skeleton com Zappies e Furnace|71.7|173
princess_ev,knight_hero,goblin_barrel_ev,inferno_tower,goblin_gang,ice_spirit,rocket,the_log|Log Bait clássico|63.4|9.1K
mortar_ev,goblins_hero,skeleton_barrel_ev,cannon_cart,rascals,minions,fireball,barbarian_barrel|Mortar Bait com Hero Goblins|61.1|2.8K
tesla_ev,knight_hero,archers_ev,x-bow,skeletons,electro_spirit,fireball,the_log|X-Bow 3.0 com Electro Spirit|61.8|8.8K
skeleton_army_ev,valkyrie_hero,goblin_barrel_ev,princess,dart_goblin,cannon,wall_breakers,ice_spirit|Log Bait com Wall Breakers|61.7|7.5K
royal_giant_ev,barbarian_barrel_hero,royal_ghost_ev,hunter,fisherman,skeletons,electro_spirit,fireball|Royal Giant Cycle 3.0|60.3|4.3K
wall_breakers_ev,valkyrie_hero,goblin_barrel_ev,princess,dart_goblin,goblin_gang,cannon,ice_spirit|Bait com Evo Wall Breakers|68.0|334
skeleton_army_ev,skeleton_king,skeleton_barrel_ev,rascals,mother_witch,dart_goblin,suspicious_bush,vines|Bush Bait com Skeleton King|67.4|215
mortar_ev,ice_wizard_hero,skeleton_barrel_ev,cannon_cart,rascals,goblin_gang,fireball,the_log|Mortar Bait com Log|62.0|2.2K
battle_ram_ev,electro_wizard_hero,royal_ghost_ev,pekka,furnace,bandit,fireball,zap|PEKKA Bridge Spam com Furnace|65.0|374
firecracker_ev,mighty_miner,cannon_ev,hog_rider,skeletons,electro_spirit,earthquake,barbarian_barrel|Hog EQ 2.6 com Barbarian Barrel|60.1|2.6K
witch_ev,giant_hero,giant_snowball_ev,bowler,guards,minions,graveyard,arrows|Hero Giant Graveyard|63.1|480
mortar_ev,goblins_hero,skeleton_barrel_ev,cannon_cart,rascals,minions,fireball,the_log|Mortar Bait com Hero Goblins e Log|62.6|1.2K
royal_recruits_ev,golden_knight,royal_hogs_ev,zappies,flying_machine,goblin_cage,arrows,barbarian_barrel|Royal Hogs Recruits com Evo Hogs|61.1|1.3K
lumberjack_ev,barbarian_king,battle_ram_ev,bowler,mother_witch,zappies,bandit,arrows|Barbarian King Bridge Spam com Evo Lumberjack|68.7|198
elite_barbarians_ev,mini_pekka_hero,witch_ev,golem,elixir_collector,skeleton_dragons,vines,barbarian_barrel|Golem E-Barbs com Evo Witch|67.6|213
dart_goblin_ev,knight_hero,goblin_barrel_ev,inferno_tower,goblin_gang,ice_spirit,rocket,the_log|Log Bait com Evo Dart Goblin|70.9|275
witch_ev,skeleton_king,skeleton_army_ev,night_witch,elixir_golem,lightning,arrows,goblin_curse|Elixir Golem com Lightning|61.3|680
skeleton_army_ev,valkyrie_hero,goblin_barrel_ev,bomb_tower,princess,dart_goblin,wall_breakers,ice_spirit|Log Bait com Bomb Tower|67.7|201
princess_ev,knight_hero,goblin_barrel_ev,tesla,goblin_gang,ice_spirit,rocket,the_log|Log Bait com Tesla|66.8|379
lumberjack_ev,electro_wizard_hero,battle_ram_ev,giant_skeleton,furnace,bandit,vines,heal_spirit|Giant Skeleton Bridge Spam com Vines|63.9|285
princess_ev,knight_hero,goblin_barrel_ev,inferno_tower,dart_goblin,goblin_gang,ice_spirit,the_log|Log Bait com Dart Goblin|66.0|611
musketeer_ev,balloon_hero,skeletons_ev,bomb_tower,miner,ice_golem,barbarian_barrel,giant_snowball|Balloon Miner Cycle|60.0|1.4K
skeleton_army_ev,valkyrie_hero,goblin_barrel_ev,princess,dart_goblin,cannon,wall_breakers,fire_spirit|Log Bait com Wall Breakers e Fire Spirit|66.7|210
minion_horde_ev,goblinstein,mortar_ev,cannon_cart,mother_witch,goblin_gang,fireball,barbarian_barrel|Mortar Goblinstein Siege|60.8|1.1K
royal_ghost_ev,goblins_hero,skeleton_barrel_ev,rascals,bomb_tower,dart_goblin,wall_breakers,vines|Skeleton Barrel Bait com Vines|65.8|263
mega_knight_ev,archer_queen,wall_breakers_ev,prince,bandit,goblin_gang,arrows,zap|Mega Knight Evo Wall Breakers|60.8|1.7K
lumberjack_ev,balloon_hero,inferno_dragon_ev,bowler,electro_dragon,freeze,tornado,barbarian_barrel|Lumberloon com Evo Lumberjack|65.3|251`;

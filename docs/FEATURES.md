# What the game does

A module-by-module map of the source, taken from the header line of each file in `source/src/`. Read a file's header comment for the detail.

| File | Purpose |
|---|---|
| `00_imports.js` | (setup) |
| `01_renderer.js` | renderer |
| `02_textures.js` | textures |
| `03_materials.js` | materials |
| `04_batching_frames_colliders.js` | batching / frames / colliders |
| `05_architectural_helpers.js` | architectural helpers |
| `06_furniture_local_frame_y_0_at_floor.js` | furniture (local frame, y=0 at floor) |
| `07_places_buildings.js` | places & buildings |
| `08_interiors.js` | INTERIORS |
| `08b_upstairs.js` | upper storeys: floors, partitions, railings and furnished bedrooms |
| `09_town_layout.js` | (setup) |
| `09c_hays.js` | Hays City: the second town, 60 miles west on the Kansas Pacific |
| `10_railroad_camp_stockyards.js` | railroad, camp, stockyards |
| `11_sky_lights.js` | sky / lights |
| `12_people.js` | people |
| `13_animals.js` | animals |
| `14_roster.js` | roster |
| `14b_hays_people.js` | the people of Hays City |
| `15_npc_runtime.js` | NPC runtime |
| `15b_nav.js` | walking routes: grid pathfinding around buildings, fences and the creek |
| `15c_busy.js` | BUSY: people at a long post find things to do there |
| `16_vehicles.js` | vehicles |
| `17_animals_runtime.js` | animals runtime |
| `18_player_input.js` | (setup) |
| `18b_gamepad.js` | Xbox (standard layout) controller |
| `19_talk_ui.js` | talk UI |
| `20_map_menu.js` | map & menu |
| `21_main_loop.js` | main loop |
| `22_additions_new_interiors.js` | ADDITIONS: new interiors |
| `22b_hays_interiors.js` | Hays City interiors: a rougher, hide-trade town, furnished room by room |
| `22c_hays_varieties.js` | HAYS VARIETIES: a two-storey variety theatre, painted and gilded like a stage set |
| `23_additions_outdoor_points_of_interest.js` | ADDITIONS: outdoor points of interest |
| `24_additions_critters_riders_flag_smoke.js` | ADDITIONS: critters, riders, flag, smoke |
| `25_terrain_the_smoky_hill_breaks.js` | TERRAIN: the Smoky Hill breaks |
| `26_fort_larkin.js` | FORT LARKIN |
| `27_rocking_r_camp_the_herd_passing_through.js` | Rocking R camp (the herd passing through) |
| `28_people_garrison_herd_outlaws_visitors.js` | People: garrison, herd, outlaws, visitors |
| `29_fort_blockhouse_lookout_tower.js` | Fort: blockhouse & lookout tower |
| `30_sound_synthesized_no_files.js` | SOUND (synthesized, no files) |
| `31_weather.js` | WEATHER |
| `32_fort_clockwork_bugle_flag_whistles_bells.js` | FORT CLOCKWORK: bugle, flag, whistles, bells |
| `33_random_events.js` | RANDOM EVENTS |
| `33b_detail.js` | REALISM: sky dome, clouds, environment, prairie, street wear |
| `33c_ultra.js` | Ultra graphics: post effects, surface relief, weathering, street clutter, ambient life |
| `33d_soundscape.js` | SOUNDSCAPE: placed music and murmur, footsteps by surface, beds of wind, crickets, birds, coyotes and cattle |
| `33e_social.js` | SOCIAL: memory of you, greetings in passing, overheard talk, a journal to keep it all |
| `33f_purse_jobs.js` | PURSE, PURCHASES, JOBS AND THINGS TO HANDLE |
| `33g_atmosphere.js` | ATMOSPHERE: dust storms, mud after rain, heat shimmer, lamps lit window by window, the night man's lantern |
| `33h_presence.js` | PRESENCE: your own body and shadow, and a pocket journal |
| `33i_visitors.js` | DAILY VISITORS: strangers come in on the cars and the road, stay a day or three, and move on |
| `33j_jobs.js` | JOB TEMPLATES: errands built each day from who is in town and where they will be |
| `33k_world.js` | THE WORLD MOVES: facts people talk about, prices, trail herds, the Breen gang's plan, and saving |
| `33l_hays_world.js` | ONE WORLD, TWO TOWNS: Hays City trade, wire news, travellers and errands up the line |
| `33m_riding.js` | RIDING: rent, buy, board, ride, tie, water, ship by rail, and answer for how you ride |
| `33n_goods.js` | WARES: commodities you can buy, carry, use, give and sell, priced town by town |
| `33o_range.js` | THE SALINE RANGE: rolling grass north of Hays City, the river and its fords, and the buffalo |
| `33p_land.js` | LAND AND HOUSES: town lots, a railroad eighty, a homestead claim; shanty, frame and sod houses |
| `33q_hunt.js` | THE HUNT: a Sharps rifle, shooting from a stand, skinning, hauling and selling hides |
| `33r_cheyenne.js` | THE CHEYENNE CHEY: a Southern Cheyenne hunting camp on the north bank of the Saline, fall 1870 |
| `33s_tradeoffs.js` | TRADE-OFFS: informing on the Breens, risky errands, rivalries, and riding with the posse |
| `33t_immersion.js` | (setup) |
| `33ta_repute.js` | A reputation that travels: what you did in one town reaches the others by rail, stage and newspaper |
| `33tb_winter.js` | Winter: snow from mid-November to mid-March |
| `33tc_seasons.js` | THE YEAR: every season, round and round |
| `33td_outfits.js` | New outfits every spring: from 1871 on the two camps and the Abilene yards belong to new bosses, brands and men |
| `33te_weatheryear.js` | The weather year: each year's shifts of fall, winter and spring and its own winter severity, with the recorded years of 1870 to 1874 set by hand |
| `33tf_mortal.js` | Mortal risk: graded hurts, the doctors' care, fever and frostbite that can kill, starvation, death and the Chronicle's notice |
| `33tg_history.js` | THE YEARS, 1870 to 1877: the dated record (telegraph column in every paper, the Chronicle's local notices), the trade rising to 1873 and leaving by 1877 (Bluestem on Ellsworth's arc), the Panic at the bank, hides and the emptied range, the Cheyenne staying away, Hickok's year in Abilene and the Coe night, the quarantine petitions, the grasshoppers and the relief, the cars to Black Hawk, the Central City fire |
| `33th_money.js` | THE PURPOSE OF MONEY: Texas steers bought in the fall and wintered on the creek against the weather year, a note at the bank on the horse or land with foreclosure, a tenant on the eighty on thirds, the doctor's credit, what you are worth and what money can do |
| `33ti_fixes.js` | LOOSE ENDS OF THE YEARS: the Gores leave the Cottage in 1872 (Mrs. Caldwell keeps it), the fever cow of 1876, relief flour on the depot platform, road agents on the Fort Laramie road in 1876-77 |
| `33ufa_mapintro.js` | THE MAP'S TAB ROW, THE INTRO SCREEN, PLACES BY VIEW, THE WHEEL-BUTTON CLICK: one button per map view across the top of every map screen with the current view marked; the start-of-session card with title, byline, date, every control and a getting-started paragraph; the Places list follows the sheet on display; a wheel-button click on any sheet sets the player down there |
| `33zu_perf.js` | FRAME RATE: the occlusion pass reuses the frame's shadow map and world matrices, hides only visible sprites, points and lines, hidden top-level groups keep their world matrices, optional instancing of repeated static meshes (off by default); the F8 overlay with frame, script, draw and GPU time, draw calls, triangles, shadow-map renders and per-pass cost; Shift+F8 turns the changes off and on |
| `33u1_townkit.js` | Town kit: materials, the sign atlas and frontage building styles shared by every city region |
| `33u_journey.js` | THE KANSAS PACIFIC TO DENVER: an overnight ride across the high plains |
| `33ub_xtowns.js` | More places: the shared machinery for the newer towns (Abilene, Kansas City, Golden) |
| `33uc_post.js` | Letters and money that travel: the mails, the telegraph, a bank account at home and drafts on other banks |
| `33ud_ride.js` | Riding between towns on your own horse, or a hired one |
| `33ue_mines.js` | Underground: mine levels you can walk, and the light you have to carry into them |
| `33uf_worldmap.js` | The whole West on one sheet: a fourth step on the map's zoom button |
| `33ug_fortride.js` | Riding to Fort Laramie: the freight road on your own horse, and the fort as a place to visit |
| `33uh_homestead.js` | Homesteading: a quarter section of government land in the breaks, under the Act of 1862 |
| `33ui_notebook.js` | The traveler's notebook: a page in the journal that sets down how things work, and where you stand |
| `33v_denver.js` | Denver, September 1870: the city at the end of the Kansas Pacific |
| `33w_denver_people.js` | Denver's people: residents with their own days |
| `33x_denver_life.js` | Denver life: the choices a visitor faces, the paper, the street, and faro |
| `33xa_denver_range.js` | The Front Range from Denver |
| `33y_faro.js` | Faro: a seat at the table, close enough to see the dealer's hands |
| `33z_window.js` | The ticket window: walk up and the agent comes to serve you |
| `33za_cheyenne.js` | Cheyenne, Wyoming Territory, September 1870: the Union Pacific town that is emptying out |
| `33zb_cheyenne_people.js` | Cheyenne's people, and the Denver Pacific's crew and passengers |
| `33zc_cheyenne_life.js` | Cheyenne: arriving, leaving, and what a man can do in a town that is emptying |
| `33zd_freight.js` | Hurd & Co.'s freight road: Camp Carlin to Fort Laramie and back |
| `33ze_freight_people.js` | The freight road's people: teamsters, the cook, the night herder, and Fort Laramie |
| `33zf_gold.js` | Central City and Black Hawk, Gilpin County, September 1870: the gold camp in Gregory Gulch |
| `33zg_gold_people.js` | Gregory Gulch's people, and the stage's |
| `33zh_gold_life.js` | The Central City stage, and what a man can do in the gold camp |
| `33zi_abilene.js` | Abilene, Dickinson County, Kansas, autumn 1870: the head of the cattle trail |
| `33zj_abilene_people.js` | Abilene's people: the marshal, the Cottage, the yards, the Texas men |
| `33zk_abilene_life.js` | Abilene: the ordinance, the yards, the cards, the trains, and Tom Smith's last warrant |
| `33zl_kc.js` | Kansas City, Missouri, autumn 1870: the end of the line |
| `33zm_kc_life.js` | Kansas City's people and doings: the depot sharper, the packing house, the market for hides |
| `33zn_golden.js` | Golden City, Jefferson County, Colorado Territory, autumn 1870 |
| `33zo_golden_life.js` | Golden's people and doings: the new railroad, the coal bank, the creek |
| `33zp_river.js` | The Missouri River: a sidewheel packet, Kansas City to St. Louis, autumn 1870 |
| `33zq_river_banks.js` | The river and its banks: a winding channel built ahead of the boat in chunks |
| `33zr_river_life.js` | The voyage: landings, woodyards, nights tied to the bank, the people aboard, the trouble on the way |
| `33zs_cheat.js` | GO ANYWHERE: a testing cheat on Shift + ` (the ~ key) |
| `33zt00_gfx_core.js` | GRAPHICS PASSES (November 30, 2026) |
| `33zt01_gfx_sky.js` | Pass 1, the sky |
| `33zt02_gfx_night.js` | Pass 2, the night sky |
| `33zt03_gfx_light.js` | Pass 3, light and air |
| `33zt04_gfx_faces.js` | Pass 4, faces and hats |
| `33zt05_gfx_clothes.js` | Pass 5, clothing and hands |
| `33zt06_gfx_motion.js` | Pass 6, how people move |
| `33zt07_gfx_animals.js` | Pass 7, horses and cattle |
| `33zt08_gfx_ground.js` | Pass 8, the ground |
| `33zt09_gfx_grass.js` | Pass 9, grass and flowers |
| `33zt10_gfx_water.js` | Pass 10, water |
| `33zt11_gfx_trees.js` | Pass 11, trees |
| `33zt12_gfx_weather.js` | Pass 12, weather you can see |
| `33zt13_gfx_nightstreets.js` | Pass 13, night streets |
| `33zt14_gfx_wind.js` | Pass 14, wind and dust |
| `33zt15_gfx_wildlife.js` | Pass 15, wildlife where there was none (the Saline range keeps its own antelope, wolves, prairie dogs and hawk) |
| `33zt16_gfx_street.js` | Pass 16, Main Street underfoot and the paint on the fronts |
| `33zt17_gfx_roofs.js` | Pass 17, rooflines and back lots |
| `33zt18_gfx_interiors.js` | Pass 18, inside |
| `33zt19_gfx_train.js` | Pass 19, the Kansas Pacific's engine |
| `33zt20_gfx_camps.js` | Pass 20, the stock yards and the drovers' camps |
| `33zt21_gfx_fort.js` | Pass 21, Fort Larkin |
| `33zt22_gfx_breaks.js` | Pass 22, the Smoky Hill breaks |
| `33zt23_gfx_hays.js` | Pass 23, Hays City across the years |
| `33zt24_gfx_varieties.js` | Pass 24, a night at the Hays Varieties |
| `33zt25_gfx_range.js` | Pass 25, the Saline range: pegged hides, skeletons by year, stampede dust, the wagon road as one ribbon |
| `33zt26_gfx_cheyenne.js` | Pass 26, the Cheyenne camp |
| `33zt27_gfx_eastern.js` | Pass 27, Abilene and Kansas City |
| `33zt28_gfx_river.js` | Pass 28, the Missouri and St. Louis |
| `33zt29_gfx_colorado.js` | Pass 29, Colorado and every chimney |
| `33zt30_gfx_wyoming.js` | Pass 30, Cheyenne, Camp Carlin, the freight road and Fort Laramie |
| `33zt30k_gfx_citykit.js` | City and river kit: gas lamps with halos and light pools, walkers who carry loads, the landing-set watch, sinking old geometry |
| `33zt31_gfx_missouri.js` | Pass 31, the Missouri moving: boils, current seams, glitter, sky and rain rings |
| `33zt32_gfx_wake.js` | Pass 32, the foam trail astern and running bow waves |
| `33zt33_gfx_wheelwater.js` | Pass 33, water pouring off the paddle buckets, drops and mist |
| `33zt34_gfx_caving.js` | Pass 34, cut banks caving into the river |
| `33zt35_gfx_furnaces.js` | Pass 35, the furnaces: breathing fire doors, two firemen stoking cordwood, sparks and glow |
| `33zt36_gfx_boilers.js` | Pass 36, riveted boilers, try-cocks, water glass, valve weights, soot, ash and fire tools |
| `33zt37_gfx_boatwear.js` | Pass 37, soot near the chimneys, rain streaks, mud at the waterline, worn decks |
| `33zt38_gfx_steam.js` | Pass 38, exhaust coughs timed to the engines, steam blown off at the bank |
| `33zt39_gfx_nightwater.js` | Pass 39, light paths on the river at night; the torch basket in flame |
| `33zt40_gfx_riverfog.js` | Pass 40, morning fog on the river in spring and fall |
| `33zt41_gfx_riverbirds.js` | Pass 41, white pelicans in migration, herons on the bank |
| `33zt42_gfx_roustabouts.js` | Pass 42, roustabouts carrying freight and cordwood over the stage |
| `33zt43_gfx_landings.js` | Pass 43, smoke over the river towns, lanterns at the levee head |
| `33zt44_gfx_otherboats.js` | Pass 44, banked-fire smoke from the other boats; the racer smokes |
| `33zt45_gfx_mississippi.js` | Pass 45, the Mississippi beside the Missouri below the mouth |
| `33zt46_gfx_stlfreight.js` | Pass 46, freight piled on the St. Louis levee |
| `33zt47_gfx_stldrays.js` | Pass 47, drays and teams working the levee |
| `33zt48_gfx_stlpaving.js` | Pass 48, worn setts, muddy joints, the wet lower levee |
| `33zt49_gfx_eads.js` | Pass 49, the Eads Bridge by the calendar, 1870 to July 4, 1874 |
| `33zt50_gfx_stlsmoke.js` | Pass 50, soft-coal smoke and mill stacks over St. Louis |
| `33zt51_gfx_stlgas.js` | Pass 51, gas lamps on the St. Louis levee and Front Street |
| `33zt52_gfx_stlcrowd.js` | Pass 52, people on the St. Louis levee |
| `33zt53_gfx_kcgas.js` | Pass 53, gas lamps on Main Street, Kansas City |
| `33zt54_gfx_kcboats.js` | Pass 54, two packets at the Kansas City levee |
| `33zt55_gfx_kcbluff.js` | Pass 55, limestone, loess and gullies on the Kansas City bluff |
| `33zt56_gfx_dvgas.js` | Pass 56, Denver gas lamps from January 22, 1871 |
| `33zt57_gfx_dvsmoke.js` | Pass 57, Denver chimneys and stove smoke |
| `33zt58_gfx_dvditch.js` | Pass 58, water in the City Ditch laterals by season |
| `33zt59_gfx_citystreets.js` | Pass 59, wheel tracks, churned ground and puddles in every town street |
| `33zt60_gfx_facades.js` | Pass 60, peeling paint kept low; soot, drips and efflorescence on brick |
| `34_boot.js` | boot |

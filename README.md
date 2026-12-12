# G0983: Horology Thermopile

A self-contained, pocketwatch-inspired arcade game built with vanilla HTML, CSS, and JavaScript. Choose a chamber, collect heat from cooling embers, charge every required thermopile pallet, and open the auxiliary door before time runs out. Avoid the blue-steel pursuers; three collisions end the expedition.

## Run locally

1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.

You can also serve the folder with any static HTTP server. The game has no build step, package installation, or runtime dependency.

## Controls

- **Move:** arrow keys or W/A/S/D.
- **Interact:** E to collect a nearby cooling ember, transfer heat to a pallet, operate a circuit switch, enter through an open auxiliary door, or engage the final master escapement. In The Thermal Circuit, inject stored heat at pallet A; connected pipes carry it to other nodes.
- **Navigate the chamber:** avoid the solid brass gearwork and blue-steel pursuers; the inner frame marks the movement boundary.
- **Pause or resume:** Escape or P, or use the Pause button.
- **Restart:** R to restart immediately, or pause and use **Restart this level** to review before confirming.
- **Touch:** hold the directional buttons and tap **E · Interact** below the game.

The heat store holds four units. Each pallet needs one heat unit in The First Spark, two in Levels II–IV, and four in The Final Escapement; the final level's gates also accept the partial-charge combinations listed below.

The introductory **The First Spark** level has two fixed cooling embers, one heat unit per pallet, a short on-screen tutorial, and no pursuers or rotating gearwork. Charging both pallets opens the auxiliary door and completes the level.

## Level progression

The five expeditions are **The First Spark**, **Gravity Shift**, **The Thermal Circuit**, **The Slipping Mainspring**, and **The Final Escapement**. Only The First Spark is initially unlocked. Completing a level unlocks the next one; completed levels remain available to replay. Completion progress is saved in this browser with `localStorage`.

In **Gravity Shift**, charge all three pallets with two heat units each, then enter the auxiliary emergency door within 105 seconds. Four cooling embers are present at the start and more appear over time. Each directional key press or heat interaction counts as one action; after every fifth action, gravity turns clockwise through down, left, up, and right. The explorer, embers, and pursuers respond to the changing pull, so use the on-screen indicator and move against it to get clear of a wall.

Two mainspring coils sweep along separate rails in **Gravity Shift**. Each pass has a visible and audible warning before the coil moves across the chamber; leave its flashing track to avoid damage and knockback.

**The Slipping Mainspring** combines three pallets, three independently tracked coil rails, gravity rotation, and an 80-second emergency timer. Compared with The Thermal Circuit, it shortens the timer from 95 to 80 seconds, raises the pursuer limit from three to four, and adds faster hazards, slipping coils, gravity, and a draining reserve. Every fifth move or E interaction turns gravity clockwise; follow the HUD indicator as the explorer, embers, and pursuers drift. Charge the three pallets (two units each), then solve the brass doors in order: Gate I requires A2+B1 and spends 8% reserve; Gate II requires A2+B2+C1 and spends 12%; Gate III requires A2+B2+C2 and spends 16%. Each gate displays its node-energy combination, reserve cost, and status; press E to wind it open, then E again to pass through. Keep an additional 1.2% reserve available for each gate's 1.1-second opening animation. The animated gears only start when the current gate's requirements and reserve are sufficient. The thermal reserve starts at 60%, drains once per second, and is replenished by 18% when a cooling ember is collected; seven ember sources are available in total. The HUD shows both countdown and reserve, and either reaching zero ends the run with a retry option. One coil at a time flashes a countdown for 2.6 seconds before sweeping across its lane; after a hit, the explorer is knocked to a nearby safe position and becomes briefly invulnerable. Coil timing, lane markers, and synthesized mechanical warning, slip, and impact sounds make each movement readable. Toggle ambience and effects, then set their shared master volume in Settings. Pausing stops both the timer and reserve drain. Completing the three gates awards 100 points per remaining second plus 500 per remaining heart; the completion screen shows the breakdown and offers a transition to **The Final Escapement** (Level V).

**The Final Escapement** is the last, largest chamber. Its four thermopiles each need four heat units, but heat can only flow from A through the switched A→B→C→D circuit; align all three directional switches before activating the pallets in that order. The damaged B→C branch leaks heat, so draw on the six starting embers and up to 18 additional spawns; all 24 sources count toward the level's ember budget. The 70-second emergency timer and a 60% reserve both run down; each ember also restores 10% reserve. Four warning-led slipping coils, five pursuers, and rotating gravity make the chamber more demanding than Level IV. After completing the circuit, clear the reserve-costing gates in order: Gate I requires A4+B2 and 6%; Gate II requires A4+B4+C3 and 10%; Gate III requires all four pallets at A4+B4+C4+D4 and 14%. Each gate also needs 1.2% reserve for its opening wind-up. Then return to the center with at least 12.1% reserve and press E to synchronize the master escapement. Victory is only recorded after all nodes are full and activated in sequence, every switch is aligned, every gate is cleared, and the final gear animation completes. The completion score includes a remaining-time bonus, remaining-heart bonus, and heat-leak penalty.

**The Thermal Circuit** adds a third pallet and four starting embers inside a branching brass-pipe network. Inject collected heat at pallet A with E; each interaction transfers up to one unit, metered to the pallet's remaining capacity, and leaves unused heat in storage. Heat flows between nodes only over connected pipes; use E at each mechanical switch to open its branch, then use E again to reverse its one-way flow. Activate the three pallets in the hinted order: choosing the wrong one resets the sequence and consumes up to one carried heat unit, if available. Changing a switch also restarts the sequence without a heat penalty. The damaged C–A branch still conducts, but leaks 28% of the energy each time heat crosses it. The compact sequence tracker, node displays, and leak total show circuit state; the door requires full nodes, a completed sequence, and both switches open and correctly directed. Its unlatching animation must finish before entry.

Completing the circuit awards 100 points per remaining whole second and 500 points per remaining heart, then subtracts 250 points per heat unit leaked (minimum score: zero). The completion screen displays the calculation and offers a direct transition to **The Slipping Mainspring** (Level IV); completed levels remain replayable from Level Selection.

The on-canvas circuit key marks energized routes in amber, idle or blocked routes in muted brass, and the damaged C–A branch in red. Junctions respond to node energy, the next pallet receives a faint ring highlight, and the damaged section flickers with sparks.

## Main menu

- **Play Game** starts the next unlocked expedition.
- **Level Selection** shows each expedition's locked, unlocked, or completed state.
- **How to Play** opens the field manual.
- **Settings** toggles reduced motion, high-contrast visuals, mechanical ambience, and sound effects, with a shared master-volume control saved in this browser.
- Credits are displayed on the main menu.

## Project files

- `index.html` — accessible game shell, canvas, and interface.
- `style.css` — responsive layout and dark brass-and-ember visual theme.
- `game.js` — rendering loop, keyboard and touch input, collisions, and game states.
- `assets/thermopile-mark.svg` — original instrument emblem and browser icon.

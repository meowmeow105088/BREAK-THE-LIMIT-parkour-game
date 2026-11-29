BREAK THE LIMIT
Game Design Document (GDD)
Version: 1.0
 Genre: 2D Precision Parkour / Action Platformer
 Art Style: Pixel Art
 Camera: Player-following side-scrolling camera
 World Structure: Separate handcrafted levels
 Difficulty: Extreme
 Physics: Hybrid realistic/arcade
 Game Modes: Single-player and multiplayer
 Story: Light narrative, gameplay-focused

1. GAME OVERVIEW
1.1 Concept
BREAK THE LIMIT is an extremely challenging 2D parkour platformer built around momentum, precision, movement combinations, and player creativity.
Players control a character capable of manipulating their movement beyond normal physical limitations.
The game features ten major movement mechanics, interconnected movement combinations, increasingly difficult levels, secret routes, time trials, competitive racing, and cooperative challenges.
The primary objective is not simply to reach the finish line. It is to master the movement system and discover the fastest, most creative ways to complete each level.
1.2 Design Philosophy
The game follows five fundamental principles:
Movement is the gameplay. Moving should be enjoyable even without obstacles.
Skill beats upgrades. Player ability should matter more than character statistics.
Difficulty must be fair. Difficult obstacles should have understandable rules.
Creativity is rewarded. Players should discover shortcuts and techniques.
Mastery takes time. Completing a level is only the beginning of mastering it.
1.3 Target Experience
The player should feel:
Fast and agile.
In control of their movement.
Rewarded for experimentation.
Challenged by increasingly difficult courses.
Excited when discovering a new movement combination.
Motivated to improve their completion times.

2. WORLD AND STORY
2.1 Premise
The world is governed by a mysterious phenomenon known as the Limit.
The Limit establishes the physical boundaries of reality, preventing ordinary people from performing impossible movements.
However, the Limit has begun to fracture.
Gravity becomes unstable, buildings float, entire environments shift, and strange pathways appear between dimensions.
The player discovers an ancient device called the Limit Core.
This device allows its user to manipulate their movement in extraordinary ways.
The player must travel through the fractured world, master its movement abilities, and reach the source of the Limit.
2.2 Narrative Style
The story should remain relatively light.
The game should communicate its narrative through:
Environmental storytelling.
Short dialogue.
Hidden messages.
Collectible memory fragments.
Brief cinematic sequences.
Region descriptions.
Gameplay should always take priority over lengthy cutscenes.
2.3 The Eight Regions
The Training Grounds — Introduction to movement.
Neon City — Urban rooftop parkour.
The Ironworks — Industrial machinery and hazards.
Skyfall — Floating islands and grappling.
The Deep — Underground environments and narrow passages.
The Inversion — Gravity manipulation.
The Fracture — Advanced movement combinations.
Beyond the Limit — Final extreme challenges.

3. CORE GAMEPLAY LOOP
The main gameplay loop:
Enter a level.
Explore the available routes.
Identify obstacles and hazards.
Use movement abilities to navigate.
Discover shortcuts and collectibles.
Reach the finish.
Receive a completion medal and score.
Unlock additional challenges.
Replay the level to improve performance.
Every level should have multiple opportunities for improvement.

4. MOVEMENT SYSTEM
The movement system is the most important part of BREAK THE LIMIT.
The player should have a physics-based controller with arcade-style responsiveness.
4.1 Basic Movement
Horizontal movement.
Acceleration and deceleration.
Variable jump height.
Ground detection.
Air control.
Momentum preservation.
Collision detection.
4.2 The Ten Abilities
1. Wall Running
Allows the player to run horizontally along suitable vertical surfaces.
Properties:
Requires sufficient speed.
Has limited duration.
Can transition into a wall jump.
Preserves horizontal momentum.
Different surfaces may have different friction.
2. Sliding
Allows the player to slide underneath obstacles.
Properties:
Reduced player height.
Reduced friction.
Momentum-dependent distance.
Downhill acceleration.
Can transition into jumping.
3. Wall Jumping
Allows the player to jump away from vertical surfaces.
Properties:
Directional launch.
Momentum preservation.
Can chain between walls.
Different jump strengths depending on movement speed.
4. Dash
A rapid directional movement ability.
Properties:
Horizontal and vertical directions.
Limited charges.
Cooldown or recharge system.
Can redirect movement.
Certain actions can restore a dash charge.
5. Double Jump
Allows the player to perform another jump while airborne.
Properties:
Midair activation.
Directional control.
Can combine with dash.
Restored when touching valid ground or special reset objects.
6. Grappling Hook
Allows the player to attach to designated grapple points.
Properties:
Variable rope length.
Swing physics.
Momentum preservation.
Grapple release.
Multiple consecutive grapple points.
7. Ledge Grabbing
Allows the player to catch platform edges.
Properties:
Automatic detection.
Pull-up action.
Sideways ledge movement.
Jump away from the ledge.
Optional stamina or grip limitations in special challenges.
8. Vaulting
Allows the player to clear low obstacles while maintaining movement.
Properties:
Obstacle detection.
Context-sensitive animation.
Momentum preservation.
Perfectly timed vault bonus.
Different vault heights.
9. Gravity Switching
Allows the player to reverse gravity between upward and downward directions.
Properties:
Normal gravity.
Inverted gravity.
Midair switching.
Ceiling movement.
Gravity-sensitive surfaces.
Special obstacles that restrict switching.
10. Momentum System
Momentum is the underlying system connecting every movement ability.
Properties:
Horizontal and vertical velocity.
Acceleration.
Friction.
Gravity.
Momentum preservation.
Collision response.
Speed-dependent movement behavior.
The system must allow players to combine abilities without unnecessarily resetting their velocity.
4.3 Advanced Movement Techniques
Advanced techniques should emerge from combinations of the normal abilities.
Examples:
Infinite Momentum
Build speed using a grapple swing.
Release the grapple.
Dash at the correct moment.
Preserve unusually high horizontal velocity.
Gravity Catapult
Build upward momentum.
Switch gravity.
Redirect movement with a dash.
Wall Chain
Alternate wall runs and wall jumps.
Avoid touching the ground.
Frame-Perfect Vault
Vault at an exact timing window.
Preserve almost all existing momentum.
These techniques should be discoverable rather than all explained directly to players.

5. PHYSICS DESIGN
5.1 Hybrid Physics
The game should combine realistic physical behavior with arcade-style control.
Realistic elements:
Momentum.
Acceleration.
Gravity.
Swinging.
Collision response.
Friction.
Arcade elements:
Responsive input.
Coyote time.
Jump buffering.
Variable jump height.
Controlled air movement.
Forgiving collision tolerances.
5.2 Important Physics Parameters
The movement controller should expose configurable properties:
Horizontal velocity.
Vertical velocity.
Maximum running speed.
Ground acceleration.
Air acceleration.
Ground friction.
Air friction.
Gravity strength.
Jump force.
Dash force.
Wall-jump force.
Grapple length.
Momentum retention.
Maximum movement speed.
These values should be configurable rather than hardcoded throughout the game.
5.3 Input Forgiveness
Implement:
Coyote Time: Allow jumping for a short period after leaving a platform.
Jump Buffering: Remember jump input briefly before landing.
Variable Jump Height: Holding jump produces a higher jump.
Input Buffering: Allow slightly early ability inputs to execute when the ability becomes available.
These features are essential for making extreme difficulty feel fair.
5.4 Physics States
The player controller should use a state machine.
Possible states:
Idle
Running
Jumping
Falling
Sliding
Wall Running
Wall Jumping
Dashing
Grappling
Ledge Grabbing
Vaulting
Gravity Inverted
Dead
Transitions must be carefully defined.
For example, a player may transition from Running to Sliding, Sliding to Jumping, Jumping to Grappling, and Grappling to Falling.
The state machine must also support valid combinations of abilities without creating contradictory states.

6. LEVEL DESIGN
6.1 Level Structure
The world uses separate handcrafted levels organized into eight regions.
Each region introduces new mechanics and increasingly complex combinations.
Suggested content per region:
8 main levels.
3 secret levels.
5 time trials.
5 movement challenges.
1 major escape sequence.
10 hidden collectibles.
These are initial content targets, not mandatory requirements for the first release.
6.2 Regional Design
Region 1: The Training Grounds
Difficulty: Beginner
Introduces:
Basic movement.
Jumping.
Sliding.
Wall running.
Momentum.
Final challenge: Cross a large training facility without stopping.
Region 2: Neon City
Difficulty: Intermediate
Introduces:
Wall jumping.
Dash.
Double jump.
Rooftop shortcuts.
Final challenge: Race across rooftops while avoiding moving trains.
Region 3: The Ironworks
Difficulty: Intermediate
Introduces:
Vaulting.
Moving platforms.
Conveyor belts.
Machinery hazards.
Final challenge: Escape a collapsing factory.
Region 4: Skyfall
Difficulty: Advanced
Introduces:
Grappling.
Swinging.
Momentum preservation.
Midair combinations.
Final challenge: Cross a chain of floating islands.
Region 5: The Deep
Difficulty: Advanced
Introduces:
Ledge grabbing.
Narrow passages.
Complex wall routes.
Precision landing.
Final challenge: Escape an underground labyrinth.
Region 6: The Inversion
Difficulty: Expert
Introduces:
Gravity switching.
Ceiling running.
Gravity puzzles.
Direction changes.
Final challenge: Navigate a rotating gravity chamber.
Region 7: The Fracture
Difficulty: Master
Introduces:
All movement abilities.
Advanced combinations.
Tight timing windows.
Secret routes.
Final challenge: Complete a continuous course without using a checkpoint.
Region 8: Beyond the Limit
Difficulty: Extreme
Introduces:
Advanced momentum manipulation.
Frame-perfect movement.
Complex combinations.
Almost no safe platforms.
Final challenge: The Impossible Run.
6.3 Level Design Rules
Every level should have:
A clear beginning and ending.
A readable visual layout.
A primary intended route.
Optional alternative routes.
Appropriate hazards.
Checkpoint placement.
Opportunities for advanced shortcuts.
The intended route should teach the mechanic, while alternative routes should reward players who understand it.

7. DIFFICULTY AND DEATH SYSTEM
7.1 Difficulty Philosophy
The game is designed for players who enjoy difficult challenges.
However, difficulty must come from:
Precision.
Timing.
Movement execution.
Speed control.
Route knowledge.
Ability combinations.
Avoid relying on invisible hazards, unpredictable physics, or unclear collision detection.
7.2 Custom Death Rules
Different game modes use different death rules.
Campaign
Respawn at the last checkpoint.
No loss of permanent collectibles.
Fast restart.
Expert Challenges
Limited checkpoints.
Stricter time requirements.
Additional movement restrictions.
Limit Breaker Challenges
No checkpoints.
Extremely difficult routes.
Full course restart after death.
Multiplayer Races
Respawn at designated race checkpoints.
Preserve race progress.
Optional elimination rules for special modes.

8. SCORING AND RANKING
8.1 Medal System
Five completion ranks:
Bronze — Complete the level.
Silver — Meet the target time.
Gold — Complete quickly with few mistakes.
Diamond — Demonstrate excellent movement and speed.
Limit Breaker — Complete an exceptionally difficult target.
8.2 Flow Score
Flow Score rewards continuous movement and ability combinations.
Example starting values:
Normal jump: 10 points.
Wall jump: 25 points.
Dash: 20 points.
Slide: 15 points.
Grapple release: 35 points.
Gravity switch: 40 points.
Perfect vault: 30 points.
Three-action combination: 50 bonus points.
Five-action combination: 150 bonus points.
A multiplier increases when players perform consecutive actions without interrupting their movement.
Scoring values should be adjusted during playtesting.
8.3 Leaderboards
Separate leaderboards should track:
Fastest completion.
Highest Flow Score.
Fewest deaths.
Best no-checkpoint completion.
Best regional performance.

9. PROGRESSION AND COLLECTIBLES
9.1 Ability Unlocks
Abilities are unlocked through campaign progression.
Suggested order:
Training Grounds: Basic movement.
Neon City: Wall running, sliding, wall jumping.
Ironworks: Dash, double jump, vaulting.
Skyfall: Grappling hook.
The Deep: Ledge grabbing.
The Inversion: Gravity switching.
The Fracture: Advanced techniques.
Beyond the Limit: Full movement mastery.
9.2 Collectibles
Limit Shards
 Used for unlocking abilities and upgrades.
Memory Fragments
 Reveal story information.
Gold Medals
 Earned through time trials.
Hidden Emblems
 Extremely difficult collectibles for dedicated players.
9.3 Upgrades
Upgrades should primarily improve movement options rather than simply increasing statistics.
Examples:
Increased grapple range.
Additional dash charge.
Better wall-running control.
Improved aerial control.
Faster landing recovery.
Additional movement combinations.
Avoid making upgrades mandatory for completing the main campaign.

10. MULTIPLAYER
10.1 Competitive Mode
Players race against one another.
Features:
First-to-finish races.
Best-time competitions.
Short sprint races.
Long obstacle courses.
Randomized race modifiers.
Ranked leaderboards.
All players should use equivalent movement physics.
10.2 Cooperative Mode
Players work together to complete special courses.
Examples:
One player activates a gravity switch while another crosses the ceiling.
Players activate platforms for each other.
Shared time trials.
Rescue challenges.
Synchronized obstacle sequences.
10.3 Ghost Racing
Players can race against recordings of previous attempts.
Ghosts should show:
Player position.
Movement animation.
Completion time.
Optional ability indicators.
Ghost Racing should work even when the original player is offline.
10.4 Multiplayer Technical Requirements
Server-authoritative race results.
Position synchronization.
Latency compensation.
Validated finish times.
Basic anti-cheat protections.
Persistent leaderboards.
Multiplayer should be developed after the single-player movement system is stable.

11. USER INTERFACE
11.1 HUD
Display:
Current speed.
Current region and level.
Dash charges.
Grapple availability.
Timer.
Medal target.
Flow Score.
Combo multiplier.
11.2 Menus
Main menu:
Play.
Multiplayer.
Level Select.
Time Trials.
Movement Encyclopedia.
Settings.
Credits.
Pause menu:
Resume.
Restart checkpoint.
Restart level.
Controls.
Settings.
Exit.
11.3 Controls
Default keyboard controls:
A/D: Move.
Space: Jump.
Shift: Dash.
S: Slide.
E: Grapple.
Q: Gravity switch.
W: Vault or interact when appropriate.
Controls must be remappable.
Controller and touchscreen layouts should also be supported.

12. ART AND AUDIO
12.1 Art Style
Pixel art with a consistent visual language.
Requirements:
Consistent character proportions.
Readable movement animations.
Distinct environmental tilesets.
Clear hazards and interactive surfaces.
Contrasting foreground and background.
Visible movement effects.
Suggested visual identity:
Neon colors for movement effects.
Darker backgrounds for depth.
Bright colors for interactive objects.
Distinct color palettes for each region.
12.2 Animation
Required player animations:
Idle.
Running.
Jumping.
Falling.
Sliding.
Wall running.
Wall jumping.
Dashing.
Grappling.
Ledge grabbing.
Vaulting.
Landing.
Death.
12.3 Audio
Sound effects:
Jump.
Double jump.
Dash.
Wall run.
Wall jump.
Grapple attachment.
Grapple release.
Vault.
Gravity switch.
Landing.
Collectibles.
Checkpoints.
Music should change between regions and become more intense during escape sequences and major challenges.

13. TECHNICAL ARCHITECTURE
13.1 Recommended Architecture
Use a modular architecture with separate systems.
Core systems:
Game loop.
Physics engine.
Player controller.
Ability manager.
Collision system.
Camera controller.
Level manager.
Hazard system.
Checkpoint manager.
Scoring system.
UI manager.
Audio manager.
Save system.
Multiplayer system.
13.2 Player Controller
The player controller should not contain every mechanic in one enormous function.
Separate abilities into individual modules.
Suggested modules:
MovementController
JumpController
DashController
WallMovementController
GrappleController
GravityController
VaultController
LedgeController
All abilities should communicate through a shared player physics state.
13.3 Physics Update
Use a fixed physics timestep.
Recommended starting point: 60 physics updates per second.
Rendering should be independent of physics updates.
Use interpolation for smooth rendering.
13.4 Camera
The camera follows the player horizontally and vertically.
Features:
Smooth following.
Dead zone.
Horizontal look-ahead based on velocity.
Vertical look-ahead during jumps and falls.
Camera bounds.
Optional zoom adjustments for high-speed sections.
Avoid excessive camera movement that makes precision platforming difficult.
13.5 Level Format
Use tile-based levels with separate data for:
Solid terrain.
Hazards.
Moving platforms.
Grapple points.
Gravity surfaces.
Collectibles.
Checkpoints.
Starting positions.
Finish triggers.
Levels should be data-driven so new levels can be created without rewriting the movement code.
13.6 Save Data
Store:
Unlocked abilities.
Completed levels.
Best times.
Medals.
Collectibles.
Settings.
Control configuration.
Personal records.

14. DEVELOPMENT ROADMAP
Phase 1: Basic Prototype
Build:
Player movement.
Horizontal acceleration.
Gravity.
Jumping.
Double jump.
Ground collision.
Wall collision.
Basic camera.
Goal: A character that feels good to control.
Phase 2: Core Parkour
Build:
Sliding.
Wall running.
Wall jumping.
Dash.
Momentum preservation.
Basic movement combinations.
Goal: A playable parkour sandbox.
Phase 3: Advanced Mechanics
Build:
Grappling.
Ledge grabbing.
Vaulting.
Gravity switching.
Advanced physics transitions.
Goal: All ten abilities work together.
Phase 4: Level System
Build:
Tile-based level loading.
Level selection.
Hazards.
Checkpoints.
Collectibles.
Finish triggers.
Restart system.
Goal: Several complete playable levels.
Phase 5: Scoring and Progression
Build:
Flow Score.
Combo multiplier.
Medal system.
Time trials.
Ability unlocks.
Save system.
Goal: A complete single-player progression loop.
Phase 6: Visual and Audio Polish
Build:
Pixel art assets.
Character animations.
Visual effects.
Music.
Sound effects.
Menus and HUD.
Goal: A polished single-player game.
Phase 7: Multiplayer
Build:
Multiplayer sessions.
Player synchronization.
Competitive races.
Cooperative challenges.
Ghost recordings.
Leaderboards.
Goal: Multiplayer functionality.
Phase 8: Final Content
Build:
Eight regions.
Secret levels.
Extreme challenges.
Story elements.
Final campaign.
Achievements.
Performance optimization.
Goal: Full release.

15. FIRST PLAYABLE BUILD
The first version should be intentionally small.
Do not build the entire game immediately.
The first playable build should contain:
One player character.
One small test environment.
Running and jumping.
Double jump.
Wall running.
Wall jumping.
Sliding.
Dash.
Momentum.
Basic collision.
Camera following.
One short obstacle course.
A restart button.
The first milestone is simple:
Create a character that can move through a small environment and feels genuinely satisfying to control.
Only after that foundation works should the advanced mechanics be added.

16. PROJECT SUCCESS CRITERIA
The game is successful when:
Basic movement feels responsive.
Advanced movement combinations work consistently.
Momentum is predictable and controllable.
Levels reward experimentation.
Difficulty comes from skill rather than unfairness.
Players have reasons to replay completed levels.
Single-player works reliably.
Multiplayer produces fair competitions.
The game performs smoothly on supported devices.
Players continue discovering new movement techniques long after finishing the campaign.

FINAL DESIGN STATEMENT
BREAK THE LIMIT is a 2D pixel-art parkour platformer where movement is both the challenge and the reward.
It combines precise platforming, physics-based momentum, advanced movement abilities, extreme obstacle courses, competitive racing, and cooperative challenges.
The goal is not simply to finish the course.
The goal is to master movement so completely that the impossible becomes possible.
BREAK THE LIMIT.
BREAK THE LIMIT — Three.js project architecture
I recommend building BREAK THE LIMIT as a 2D game rendered with Three.js, using TypeScript and a custom 2D physics system.
One important distinction: Three.js handles rendering, cameras, sprites, and visual effects. It is not a complete 2D game engine, so we’ll build the movement, collision, and level systems ourselves. That’s actually a good fit for this game because its momentum and parkour mechanics need precise control.
1. Overall technology
Part
Technology
Purpose
Language
TypeScript
Main game code
Rendering
Three.js
2D pixel-art world
Development
Vite
Local server and build system
Physics
Custom 2D physics
Momentum, gravity, collisions
Levels
JSON + tile data
Handcrafted courses
Audio
Web Audio API
Music and sound effects
Saving
LocalStorage initially
Progress and records
Multiplayer
WebSockets later
Races and co-op

How it will run on every platform
BREAK THE LIMIT — shared TypeScript game
One gameplay codebase
Web
Browser + keyboard/touch
Desktop
Windows + macOS wrapper
Tablet
iPad browser or installed app
Mobile
Touch controls
The game itself should not care whether it is running in a browser or a desktop wrapper. Platform-specific features—such as fullscreen, touch controls, and file access—will live in separate modules.
For desktop packaging, I’d start with Tauri. For mobile, we can first support mobile browsers, then investigate packaging the game as an app.
2. Project folder structure
This is the structure I’d use as the game grows:
break-the-limit/
│
├── public/
│   ├── textures/
│   ├── audio/
│   ├── fonts/
│   └── icons/
│
├── src/
│   ├── main.ts
│   │
│   ├── core/
│   │   ├── Game.ts
│   │   ├── GameLoop.ts
│   │   ├── Time.ts
│   │   └── EventBus.ts
│   │
│   ├── rendering/
│   │   ├── Renderer.ts
│   │   ├── Camera.ts
│   │   ├── Sprite.ts
│   │   ├── PixelArt.ts
│   │   └── Effects.ts
│   │
│   ├── physics/
│   │   ├── PhysicsWorld.ts
│   │   ├── PhysicsBody.ts
│   │   ├── Collision.ts
│   │   ├── CollisionWorld.ts
│   │   └── PhysicsConfig.ts
│   │
│   ├── player/
│   │   ├── Player.ts
│   │   ├── PlayerState.ts
│   │   ├── MovementController.ts
│   │   └── abilities/
│   │       ├── Jump.ts
│   │       ├── Dash.ts
│   │       ├── Slide.ts
│   │       ├── WallRun.ts
│   │       ├── WallJump.ts
│   │       ├── Grapple.ts
│   │       ├── Vault.ts
│   │       ├── LedgeGrab.ts
│   │       └── GravitySwitch.ts
│   │
│   ├── input/
│   │   ├── InputManager.ts
│   │   ├── KeyboardInput.ts
│   │   ├── GamepadInput.ts
│   │   └── TouchInput.ts
│   │
│   ├── levels/
│   │   ├── LevelManager.ts
│   │   ├── LevelLoader.ts
│   │   └── data/
│   │       └── test-level.json
│   │
│   ├── systems/
│   │   ├── CheckpointSystem.ts
│   │   ├── HazardSystem.ts
│   │   ├── CollectibleSystem.ts
│   │   ├── ScoreSystem.ts
│   │   └── SaveSystem.ts
│   │
│   ├── ui/
│   │   ├── HUD.ts
│   │   ├── MainMenu.ts
│   │   └── PauseMenu.ts
│   │
│   └── platform/
│       ├── Platform.ts
│       └── Capabilities.ts
│
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
Why separate everything? Imagine changing the grapple hook. It should not require rewriting the camera, collision engine, or level loader. Each system should have a clear responsibility.
For the first prototype, we won’t build all these files immediately. We’ll build a small playable slice, then expand it without throwing away the foundation.
3. Physics implementation
This is the most important part of BREAK THE LIMIT. The game should feel responsive, but it must also preserve momentum.
Coordinate system
We’ll use normal 2D coordinates:
X increases to the right.
Y increases upward.
The player has a position and velocity.
Gravity pulls the player downward.
Platforms are rectangles.
Player physics model
Conceptual diagram: the blue arrow represents horizontal velocity, and the orange arrow represents downward gravity.
The most important rule: preserve velocity
A common mistake in platformers is resetting the player’s speed whenever they jump, dash, or touch a wall.
We should avoid that.
For example:
Run to the right at 12 units per second.
Jump.
Wall-jump.
Dash diagonally.
Release the dash.
The player should still have meaningful momentum after those actions. Each ability can modify velocity, but should not arbitrarily erase it.
Fixed-timestep physics
Physics should update at a consistent 60 updates per second, independently of the rendering frame rate.
That helps keep movement predictable on fast desktop computers and slower mobile devices.
Initial physics settings
These are starting values for testing, not final balancing numbers.
Setting
Starting value
Player width
0.8 units
Player height
1.5 units
Gravity
28 units/s²
Running speed
9 units/s
Ground acceleration
55 units/s²
Air acceleration
18 units/s²
Ground friction
45 units/s²
Jump velocity
12 units/s
Double jump velocity
10 units/s
Dash velocity
19 units/s
Wall-jump horizontal velocity
11 units/s
Coyote time
0.10 seconds
Jump buffer
0.12 seconds

Physics update order
Read player input.
Decide which movement ability is active.
Apply acceleration and gravity.
Update velocity.
Move the player.
Resolve horizontal collisions.
Resolve vertical collisions.
Update grounded and wall-contact states.
Update camera and animations.
The order matters. For example, collision detection must happen after movement, or the player may pass through a platform.
4. First playable prototype
Starter project created
I’ve created a starter project with the initial movement system and a small test course.
BREAK THE LIMIT — Three.js Prototype
Vite + TypeScript + Three.js
Download the starter project
What’s included
2D Three.js rendering
Running and acceleration
Jumping and double jumping
Basic wall jumping and wall running
Dashing
Sliding
Momentum and gravity
Platform collision
Smooth following camera
Keyboard and basic touchscreen controls
A small parkour test course
Prototype controls
Action
Keyboard
Move left
A
Move right
D
Jump
W/Space
Double jump
W/Space again in midair
Dash
f/Shift
Slide
S
Restart
R

The mobile version also has basic on-screen controls.
5. How the physics actually works
The prototype uses a custom physics system rather than relying on Three.js for movement.
Velocity and acceleration
Every physics update, the game changes velocity based on acceleration:
v_{\text{new}}=v_{\text{old}}+a\Delta t
Then it changes the position:
x_{\text{new}}=x_{\text{old}}+v_x\Delta ty_{\text{new}}=y_{\text{old}}+v_y\Delta t
Gravity is applied to vertical velocity:
v_y=v_y-g\Delta t
This is what makes jumping, falling, and momentum work.
Collision detection
For the first version, we’ll use AABB collision detection (Axis-Aligned Bounding Boxes).
Rectangle collision
When the player rectangle overlaps a platform rectangle, the physics engine moves the player back to the collision boundary.
The prototype resolves horizontal and vertical collisions separately. This helps prevent the player from getting stuck inside platforms.
Later, we should add:
Collision layers.
One-way platforms.
Moving platforms.
Sloped surfaces.
Hazard collision.
More accurate wall-contact detection.
Important movement features
Coyote time: The player can still jump for 0.10 seconds after leaving a platform.
Jump buffering: Pressing jump slightly before landing stores the input for 0.12 seconds.
Momentum preservation: Dash, wall-jump, and grapple should modify existing velocity instead of automatically resetting it.
These little details make a huge difference in a precision platformer.
6. How I recommend developing the full game
We should build BREAK THE LIMIT in stages, rather than trying to implement all ten abilities immediately.
Stage 1 — Movement foundation
 Start here
Running, jumping, and double jumping
Gravity and collision
Momentum
Dash and slide
Wall jumping and wall running
Camera


Stage 2 — Advanced parkour
Grappling hook
Ledge grabbing
Vaulting
Gravity switching
Ability combinations
Stage 3 — Level creation
Tile-based level editor or JSON level format
Checkpoints
Hazards
Collectibles
Finish lines
Multiple routes
Stage 4 — Game systems
Flow Score
Combos
Medals
Time trials
Save system
Level selection
Stage 5 — Presentation
Pixel-art character
Animations
Visual effects
Music and sound
Menus and HUD
Stage 6 — Multiplayer and platforms
Ghost racing
Competitive races
Cooperative challenges
Desktop packaging
Mobile optimization
7. Three important engineering decisions
Before the game gets much bigger, I’d establish these rules:
Physics is independent of rendering. A slow frame rate should not change how far the player jumps.
Abilities are independent modules. The grapple hook should not be buried inside the main player movement code.
Levels are data-driven. We should be able to create a new level without changing the physics code.
The ZIP is deliberately a small prototype, so its first implementation keeps the code together. Once its movement feels good, we’ll split it into the architecture above.
8. What I want to build next
The most important thing is making the movement feel amazing before creating hundreds of levels.
I’d suggest our next milestone be Movement Prototype 2.0:
A proper player state machine.
Separate movement ability modules.
More reliable wall detection.
Configurable physics settings.
A speed indicator.
A movement testing arena with different obstacles.
A debug mode showing velocity, collision boxes, and player state.
One design choice will affect how we build the physics:
Should BREAK THE LIMIT have a maximum movement speed, or should players be able to build practically unlimited momentum through advanced movement combinations?
My recommendation is a very high configurable speed limit initially, with the option to raise it or remove it in special challenges.
That’s a fantastic direction for BREAK THE LIMIT. Instead of simply being a fast platformer, it becomes a momentum-mastery game where players can build absurd amounts of speed through increasingly complicated movement combinations.
Let’s make this an official physics design decision.
BREAK THE LIMIT — MOMENTUM CAP
25,000 units/s
Design decision
The maximum permitted player speed, measured as the magnitude of the velocity vector.
Normal movement: approximately 9 units/s.
Advanced movement: hundreds of units/s.
Extreme combinations: thousands of units/s.
Theoretical maximum: approximately 25,000 units/s.
1. Momentum progression
I want the game to have a massive gap between ordinary movement and extreme mastery.
Speed
Skill level
Example
9
Beginner
Normal running
25
Intermediate
Dash + jump
100
Advanced
Wall-run combinations
500
Expert
Grapple swing + dash
2,000
Master
Repeated momentum transfers
5,000
Insane
Complex multi-ability chains
10,000
Legendary
Near-perfect movement sequences
20,000
Limit breaker
Extremely precise combinations
25,000
Absolute limit
Maximum speed

These are proposed milestones, not guaranteed speeds from individual abilities.
2. Momentum combination system
The important part is that abilities should interact with existing velocity.
For example:
Example: Extreme momentum chain
Build up running speed.
Wall-run to gain additional horizontal velocity.
Wall-jump at a carefully chosen angle.
Grapple onto a distant anchor.
Swing to build velocity.
Release the grapple at the perfect angle.
Dash in the direction of travel.
Switch gravity to redirect the trajectory.
Repeat the sequence without losing momentum.
Goal: enormous velocity through player skill.
I would avoid simply giving players a huge speed boost for pressing several buttons. The speed should emerge from the physics and the timing.
3. Physics changes
We need to make a few important changes to the earlier physics design.
A. Speed cap
Instead of limiting horizontal and vertical speed separately, cap the total velocity:
v=\sqrt{v_x^2+v_y^2}
If speed exceeds 25,000, scale both velocity components proportionally.
const MAX_SPEED = 25000;

function enforceSpeedLimit(body: PhysicsBody) {
    const speed = Math.hypot(body.vx, body.vy);

    if (speed > MAX_SPEED) {
        const scale = MAX_SPEED / speed;

        body.vx *= scale;
        body.vy *= scale;
    }
}
This preserves the player’s direction.
B. Ability momentum transfer
Abilities should have different interactions with existing velocity:
Dash: adds directional velocity.
Grapple: redirects velocity through rope tension.
Wall jump: transfers velocity away from the wall.
Gravity switch: reverses gravitational acceleration, not velocity.
Slide: preserves horizontal velocity and reduces friction.
Vault: redirects velocity over obstacles.
C. Speed-dependent physics
At extreme speeds, normal collision detection will not be sufficient. A player could travel through an entire platform between physics updates.
We should implement:
Swept collision detection.
Continuous collision detection for important objects.
Adaptive physics substeps.
High-speed collision safeguards.
For example, at 25,000 units/s, a player moving for 1/60 of a second travels approximately 416.7 units. That is far too much for ordinary frame-by-frame collision checks.
4. An important technical decision: world scale
We should keep the world scale consistent even when players move incredibly fast.
I suggest:
One tile = 16 world units.
Player height = 24 world units.
Normal running speed = 144 world units/s.
Maximum speed = 25,000 world units/s.
This means the maximum speed is approximately 1,562.5 tiles per second.
We will need high-speed collision handling and a camera that can smoothly follow extremely fast movement.
5. New feature: Momentum mastery rating
I also suggest tracking a player’s highest speed and their most impressive movement chain.
Movement statistics
Current speed
9.0
units/s
Personal record
25,000
units/s maximum
Movement chain
Wall RunWall JumpGrappleReleaseDashGravity Switch
Illustrative HUD concept, not a live game reading.
One more idea: special levels could reward players for reaching particular speed milestones, rather than simply finishing as quickly as possible.
My recommendation: Make 25,000 units/s the hard cap, but make reaching even 5,000 units/s an extraordinary accomplishment. The game should reward clever combinations, precise timing, and understanding of physics—not button mashing.
IMPORTS
For BREAK THE LIMIT, using Three.js + TypeScript + Vite, these are the imports and packages I recommend.
1. Install the required packages
Open your VS Code terminal inside the project folder and run:
npm install three
npm install -D typescript vite @types/three
2. Main imports
These are the imports you’ll use throughout the project.
Package
Import
Purpose
Three.js
three
Rendering, cameras, sprites, geometry
Vite
vite
Development server and bundling
TypeScript
typescript
Type-safe game code
Three.js types
@types/three
TypeScript definitions

3. Recommended imports by file
main.ts
import * as THREE from "three";
import { Game } from "./core/Game";
core/Game.ts
import * as THREE from "three";

import { GameLoop } from "./GameLoop";
import { Renderer } from "../rendering/Renderer";
import { Camera } from "../rendering/Camera";
import { Player } from "../player/Player";
import { InputManager } from "../input/InputManager";
import { PhysicsWorld } from "../physics/PhysicsWorld";
rendering/Renderer.ts
import * as THREE from "three";
rendering/Camera.ts
import * as THREE from "three";
player/Player.ts
import * as THREE from "three";

import { MovementController } from "./MovementController";
import { PhysicsBody } from "../physics/PhysicsBody";
import { PlayerState } from "./PlayerState";
physics/PhysicsWorld.ts
import { PhysicsBody } from "./PhysicsBody";
import { CollisionWorld } from "./CollisionWorld";
import { PhysicsConfig } from "./PhysicsConfig";
input/InputManager.ts
import { KeyboardInput } from "./KeyboardInput";
import { GamepadInput } from "./GamepadInput";
import { TouchInput } from "./TouchInput";
levels/LevelManager.ts
import * as THREE from "three";

import { LevelLoader } from "./LevelLoader";
4. Optional libraries for later
You don’t need these immediately, but they could be useful as the game grows.
Library
Install command
Purpose
Howler.js
npm install howler
Audio and music
GSAP
npm install gsap
UI and visual animations
Zod
npm install zod
Validate level data
Socket.IO
npm install socket.io-client
Multiplayer networking
Vitest
npm install -D vitest
Physics and game testing

5. My recommended initial dependencies
Start with these
{
  "dependencies": {
    "three": "^0.0.0"
  },
  "devDependencies": {
    "@types/three": "^0.0.0",
    "typescript": "^0.0.0",
    "vite": "^0.0.0"
  }
}
The version numbers above are placeholders; let npm install select the compatible versions and write the actual numbers into package.json.
One important recommendation: Don’t install a separate physics engine like Matter.js or Rapier yet. Since BREAK THE LIMIT needs highly customized momentum, wall interactions, and a 25,000 units/s speed cap, I recommend keeping physics custom.
That gives us complete control over the movement system. NOTE: we use the three.js for rendering the background, not for the game itself


BREAK THE LIMIT — Speed Combo Catalogue

A progression catalogue of 660 movement combos for the 2D
precision-parkour game BREAK THE LIMIT.

• Basic: 10 combos
• Intermediate: 50 combos
• Advanced: 100 combos
• Expert: 500 combos

The higher tiers deliberately rotate through many different route
families. They are not all dash-exit combos: they include wall relays,
grapple swings, gravity transfers, ramp launches, vault chains, airborne
routes, falling routes, and momentum redirects.

Important physics rules

1. Preserve momentum. Dash and other abilities should add an
impulse or redirect velocity, not automatically erase existing
velocity.
2. Total speed: speed = sqrt(vx * vx + vy * vy), capped at
25,000 units/second.
3. Geometry matters. A sequence is a route to attempt, not a
guarantee of higher speed. Surfaces, ramps, grapple points,
ceilings, and landing zones must be available.
4. Prevent infinite acceleration. Use charges, cooldowns, timing
windows, and environmental constraints.
5. Use continuous collision detection. At 25,000 units/second, a 60
Hz physics step can cover about 416.7 world units. Swept collision
tests or adaptive collision substeps are necessary.
6. Score execution. Reward clean timing, speed gained, route
difficulty, and successful landings.

Combo notation

• → means perform the next action.
• Opposite Wall means transfer to a nearby wall on the other side of
the player’s path.
• Release means release the grapple at the chosen swing angle.
• Gravity Switch means invert or redirect gravity using the level’s
gravity mechanic.
• Ramp means a sloped surface that can redirect momentum.
• Edge Drop means leave a ledge intentionally before the next aerial
action.
• A timing or entry note describes how to execute the route; it is not
a separate ability.

Basic — 10 combos

Starter chains that teach the core movement actions. Focus on clean
inputs and preserving momentum.

1. Double Dash

• Sequence: Run → Dash → Dash
• Execution: Chain two dashes with clean timing; requires a valid
second charge.

2. Jump Dash

• Sequence: Run → Jump → Dash
• Execution: Convert the takeoff into forward air speed.

3. Slide Dash

• Sequence: Run → Slide → Dash
• Execution: Use a low-profile approach before the dash.

4. Double-Jump Dash

• Sequence: Jump → Double Jump → Dash
• Execution: Spend the second jump before the dash.

5. Vault Dash

• Sequence: Run → Vault → Dash
• Execution: Dash out of a successful vault.

6. Wall-Run Dash

• Sequence: Run → Wall Run → Dash
• Execution: Dash while leaving a wall-run surface.

7. Wall-Jump Dash

• Sequence: Wall Jump → Dash
• Execution: Carry the wall-jump launch into a dash.

8. Ramp Launch

• Sequence: Run → Ramp → Jump
• Execution: Use a ramp to gain a stronger launch angle.

9. Grapple Release

• Sequence: Jump → Grapple → Swing → Release
• Execution: Release at a useful swing angle to preserve
tangential speed.

10. Slide Jump

• Sequence: Run → Slide → Jump
• Execution: Convert a slide into a low, fast jump. ##
Intermediate — 50 combos

Combine movement systems and begin using the level geometry. The routes
rotate through distinct movement families.

1. Intermediate 001 — Wall-to-Wall Relay (perfect-window timing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Dash
• Execution: Use the wall-to-wall relay route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

2. Intermediate 002 — Grapple Pendulum (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Gravity Switch
• Execution: Use the grapple pendulum route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

3. Intermediate 003 — Gravity Ceiling Transfer (downhill entry)

• Sequence: Downhill entry → Run → Jump → Gravity Switch → Ceiling
Run → Wall Jump → Slide
• Execution: Use the gravity ceiling transfer route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

4. Intermediate 004 — Ramp-to-Air Launch (diagonal exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Release
• Execution: Use the ramp-to-air launch route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

5. Intermediate 005 — Vaulting Gauntlet (delayed release)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Air Dash
• Execution: Use the vaulting gauntlet route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

6. Intermediate 006 — Air Dash Weave (perfect-window timing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Landing Cancel
• Execution: Use the air dash weave route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

7. Intermediate 007 — Grapple-Wall Transfer (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Fast-Fall
• Execution: Use the grapple-wall transfer route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

8. Intermediate 008 — Reverse Gravity Drop (downhill entry)

• Sequence: Downhill entry → Run → Edge Drop → Gravity Switch →
Fall → Gravity Switch → Dash → Grapple Release
• Execution: Use the reverse gravity drop route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

9. Intermediate 009 — Triple Wall Rebound (diagonal exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Double Jump
• Execution: Use the triple wall rebound route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

10. Intermediate 010 — Slide-Ceiling Break (delayed release)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Wall Run
• Execution: Use the slide-ceiling break route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

11. Intermediate 011 — Grapple Slingshot (perfect-window timing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Opposite Wall Transfer
• Execution: Use the grapple slingshot route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

12. Intermediate 012 — Ledge-to-Ledge Vault (long grapple swing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Ledge
Grab
• Execution: Use the ledge-to-ledge vault route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

13. Intermediate 013 — Momentum Redirect (downhill entry)

• Sequence: Downhill entry → Dash → Wall Impact → Wall Jump →
Gravity Switch → Dash → Grapple Reattach
• Execution: Use the momentum redirect route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

14. Intermediate 014 — Vertical Shaft Climb (diagonal exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Momentum Redirect
• Execution: Use the vertical shaft climb route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

15. Intermediate 015 — Low-Profile Launch (delayed release)

• Sequence: Run → Slide → Vault → Jump → Dash → Wall Jump
• Execution: Use the low-profile launch route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

16. Intermediate 016 — Airborne Grapple Chain (perfect-window timing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Vault
• Execution: Use the airborne grapple chain route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

17. Intermediate 017 — Diagonal Wall Sprint (long grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ramp Launch
• Execution: Use the diagonal wall sprint route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

18. Intermediate 018 — Falling-Speed Catch (downhill entry)

• Sequence: Downhill entry → Edge Drop → Fall → Grapple → Swing →
Release → Dash → Ceiling Run
• Execution: Use the falling-speed catch route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

19. Intermediate 019 — Gravity Pinball (diagonal exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Directional Burst
• Execution: Use the gravity pinball route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

20. Intermediate 020 — Ramp Rebound Chain (delayed release)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Wall Rebound
• Execution: Use the ramp rebound chain route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

21. Intermediate 021 — Wall-to-Wall Relay (near-wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Grapple Release
• Execution: Use the wall-to-wall relay route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

22. Intermediate 022 — Grapple Pendulum (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Double Jump
• Execution: Use the grapple pendulum route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

23. Intermediate 023 — Gravity Ceiling Transfer (horizontal exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Wall Run
• Execution: Use the gravity ceiling transfer route with
horizontal exit. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

24. Intermediate 024 — Ramp-to-Air Launch (tight landing window)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Opposite
Wall Transfer
• Execution: Use the ramp-to-air launch route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

25. Intermediate 025 — Vaulting Gauntlet (early input timing)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ledge Grab
• Execution: Use the vaulting gauntlet route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

26. Intermediate 026 — Air Dash Weave (near-wall transfer)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Grapple Reattach
• Execution: Use the air dash weave route with near-wall transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

27. Intermediate 027 — Grapple-Wall Transfer (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Wall Run → Wall Jump → Momentum Redirect
• Execution: Use the grapple-wall transfer route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

28. Intermediate 028 — Reverse Gravity Drop (horizontal exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Jump
• Execution: Use the reverse gravity drop route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

29. Intermediate 029 — Triple Wall Rebound (tight landing window)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Vault
• Execution: Use the triple wall rebound route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

30. Intermediate 030 — Slide-Ceiling Break (early input timing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Ramp Launch
• Execution: Use the slide-ceiling break route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

31. Intermediate 031 — Grapple Slingshot (near-wall transfer)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Ceiling Run
• Execution: Use the grapple slingshot route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

32. Intermediate 032 — Ledge-to-Ledge Vault (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Vault → Edge Drop →
Grapple → Release → Directional Burst
• Execution: Use the ledge-to-ledge vault route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

33. Intermediate 033 — Momentum Redirect (horizontal exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Wall Rebound
• Execution: Use the momentum redirect route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

34. Intermediate 034 — Vertical Shaft Climb (tight landing window)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Dash
• Execution: Use the vertical shaft climb route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

35. Intermediate 035 — Low-Profile Launch (early input timing)

• Sequence: Run → Slide → Vault → Jump → Dash → Gravity Switch
• Execution: Use the low-profile launch route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

36. Intermediate 036 — Airborne Grapple Chain (near-wall transfer)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Slide
• Execution: Use the airborne grapple chain route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

37. Intermediate 037 — Diagonal Wall Sprint (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Wall Run → Wall Jump →
Dash → Diagonal Exit → Release
• Execution: Use the diagonal wall sprint route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

38. Intermediate 038 — Falling-Speed Catch (horizontal exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Air Dash
• Execution: Use the falling-speed catch route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

39. Intermediate 039 — Gravity Pinball (tight landing window)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Landing Cancel
• Execution: Use the gravity pinball route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

40. Intermediate 040 — Ramp Rebound Chain (early input timing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Fast-Fall
• Execution: Use the ramp rebound chain route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

41. Intermediate 041 — Wall-to-Wall Relay (grounded entry)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
• Execution: Use the wall-to-wall relay route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

42. Intermediate 042 — Grapple Pendulum (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Vault
• Execution: Use the grapple pendulum route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

43. Intermediate 043 — Gravity Ceiling Transfer (mid-air direction correction)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Ramp Launch
• Execution: Use the gravity ceiling transfer route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

44. Intermediate 044 — Ramp-to-Air Launch (high-angle approach)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ceiling Run
• Execution: Use the ramp-to-air launch route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

45. Intermediate 045 — Vaulting Gauntlet (ceiling transfer)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Directional
Burst
• Execution: Use the vaulting gauntlet route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

46. Intermediate 046 — Air Dash Weave (grounded entry)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Rebound
• Execution: Use the air dash weave route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

47. Intermediate 047 — Grapple-Wall Transfer (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Dash
• Execution: Use the grapple-wall transfer route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

48. Intermediate 048 — Reverse Gravity Drop (mid-air direction correction)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash
• Execution: Use the reverse gravity drop route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

49. Intermediate 049 — Triple Wall Rebound (high-angle approach)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Slide
• Execution: Use the triple wall rebound route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

50. Intermediate 050 — Slide-Ceiling Break (ceiling transfer)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Release
• Execution: Use the slide-ceiling break route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it. ## Advanced — 100 combos

Demand precise sequencing, deliberate surface transfers, and careful
management of ability charges.

1. Advanced 001 — Wall-to-Wall Relay (perfect-window timing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Dash
• Execution: Use the wall-to-wall relay route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

2. Advanced 002 — Grapple Pendulum (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Gravity Switch
• Execution: Use the grapple pendulum route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

3. Advanced 003 — Gravity Ceiling Transfer (downhill entry)

• Sequence: Downhill entry → Run → Jump → Gravity Switch → Ceiling
Run → Wall Jump → Slide
• Execution: Use the gravity ceiling transfer route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

4. Advanced 004 — Ramp-to-Air Launch (diagonal exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Release
• Execution: Use the ramp-to-air launch route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

5. Advanced 005 — Vaulting Gauntlet (delayed release)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Air Dash
• Execution: Use the vaulting gauntlet route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

6. Advanced 006 — Air Dash Weave (perfect-window timing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Landing Cancel
• Execution: Use the air dash weave route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

7. Advanced 007 — Grapple-Wall Transfer (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Fast-Fall
• Execution: Use the grapple-wall transfer route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

8. Advanced 008 — Reverse Gravity Drop (downhill entry)

• Sequence: Downhill entry → Run → Edge Drop → Gravity Switch →
Fall → Gravity Switch → Dash → Grapple Release
• Execution: Use the reverse gravity drop route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

9. Advanced 009 — Triple Wall Rebound (diagonal exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Double Jump
• Execution: Use the triple wall rebound route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

10. Advanced 010 — Slide-Ceiling Break (delayed release)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Wall Run
• Execution: Use the slide-ceiling break route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

11. Advanced 011 — Grapple Slingshot (perfect-window timing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Opposite Wall Transfer
• Execution: Use the grapple slingshot route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

12. Advanced 012 — Ledge-to-Ledge Vault (long grapple swing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Ledge
Grab
• Execution: Use the ledge-to-ledge vault route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

13. Advanced 013 — Momentum Redirect (downhill entry)

• Sequence: Downhill entry → Dash → Wall Impact → Wall Jump →
Gravity Switch → Dash → Grapple Reattach
• Execution: Use the momentum redirect route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

14. Advanced 014 — Vertical Shaft Climb (diagonal exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Momentum Redirect
• Execution: Use the vertical shaft climb route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

15. Advanced 015 — Low-Profile Launch (delayed release)

• Sequence: Run → Slide → Vault → Jump → Dash → Wall Jump
• Execution: Use the low-profile launch route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

16. Advanced 016 — Airborne Grapple Chain (perfect-window timing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Vault
• Execution: Use the airborne grapple chain route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

17. Advanced 017 — Diagonal Wall Sprint (long grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ramp Launch
• Execution: Use the diagonal wall sprint route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

18. Advanced 018 — Falling-Speed Catch (downhill entry)

• Sequence: Downhill entry → Edge Drop → Fall → Grapple → Swing →
Release → Dash → Ceiling Run
• Execution: Use the falling-speed catch route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

19. Advanced 019 — Gravity Pinball (diagonal exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Directional Burst
• Execution: Use the gravity pinball route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

20. Advanced 020 — Ramp Rebound Chain (delayed release)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Wall Rebound
• Execution: Use the ramp rebound chain route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

21. Advanced 021 — Wall-to-Wall Relay (near-wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Grapple Release
• Execution: Use the wall-to-wall relay route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

22. Advanced 022 — Grapple Pendulum (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Double Jump
• Execution: Use the grapple pendulum route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

23. Advanced 023 — Gravity Ceiling Transfer (horizontal exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Wall Run
• Execution: Use the gravity ceiling transfer route with
horizontal exit. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

24. Advanced 024 — Ramp-to-Air Launch (tight landing window)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Opposite
Wall Transfer
• Execution: Use the ramp-to-air launch route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

25. Advanced 025 — Vaulting Gauntlet (early input timing)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ledge Grab
• Execution: Use the vaulting gauntlet route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

26. Advanced 026 — Air Dash Weave (near-wall transfer)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Grapple Reattach
• Execution: Use the air dash weave route with near-wall transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

27. Advanced 027 — Grapple-Wall Transfer (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Wall Run → Wall Jump → Momentum Redirect
• Execution: Use the grapple-wall transfer route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

28. Advanced 028 — Reverse Gravity Drop (horizontal exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Jump
• Execution: Use the reverse gravity drop route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

29. Advanced 029 — Triple Wall Rebound (tight landing window)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Vault
• Execution: Use the triple wall rebound route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

30. Advanced 030 — Slide-Ceiling Break (early input timing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Ramp Launch
• Execution: Use the slide-ceiling break route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

31. Advanced 031 — Grapple Slingshot (near-wall transfer)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Ceiling Run
• Execution: Use the grapple slingshot route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

32. Advanced 032 — Ledge-to-Ledge Vault (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Vault → Edge Drop →
Grapple → Release → Directional Burst
• Execution: Use the ledge-to-ledge vault route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

33. Advanced 033 — Momentum Redirect (horizontal exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Wall Rebound
• Execution: Use the momentum redirect route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

34. Advanced 034 — Vertical Shaft Climb (tight landing window)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Dash
• Execution: Use the vertical shaft climb route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

35. Advanced 035 — Low-Profile Launch (early input timing)

• Sequence: Run → Slide → Vault → Jump → Dash → Gravity Switch
• Execution: Use the low-profile launch route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

36. Advanced 036 — Airborne Grapple Chain (near-wall transfer)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Slide
• Execution: Use the airborne grapple chain route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

37. Advanced 037 — Diagonal Wall Sprint (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Wall Run → Wall Jump →
Dash → Diagonal Exit → Release
• Execution: Use the diagonal wall sprint route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

38. Advanced 038 — Falling-Speed Catch (horizontal exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Air Dash
• Execution: Use the falling-speed catch route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

39. Advanced 039 — Gravity Pinball (tight landing window)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Landing Cancel
• Execution: Use the gravity pinball route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

40. Advanced 040 — Ramp Rebound Chain (early input timing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Fast-Fall
• Execution: Use the ramp rebound chain route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

41. Advanced 041 — Wall-to-Wall Relay (grounded entry)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
• Execution: Use the wall-to-wall relay route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

42. Advanced 042 — Grapple Pendulum (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Vault
• Execution: Use the grapple pendulum route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

43. Advanced 043 — Gravity Ceiling Transfer (mid-air direction correction)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Ramp Launch
• Execution: Use the gravity ceiling transfer route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

44. Advanced 044 — Ramp-to-Air Launch (high-angle approach)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ceiling Run
• Execution: Use the ramp-to-air launch route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

45. Advanced 045 — Vaulting Gauntlet (ceiling transfer)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Directional
Burst
• Execution: Use the vaulting gauntlet route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

46. Advanced 046 — Air Dash Weave (grounded entry)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Rebound
• Execution: Use the air dash weave route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

47. Advanced 047 — Grapple-Wall Transfer (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Dash
• Execution: Use the grapple-wall transfer route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

48. Advanced 048 — Reverse Gravity Drop (mid-air direction correction)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash
• Execution: Use the reverse gravity drop route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

49. Advanced 049 — Triple Wall Rebound (high-angle approach)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Slide
• Execution: Use the triple wall rebound route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

50. Advanced 050 — Slide-Ceiling Break (ceiling transfer)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Release
• Execution: Use the slide-ceiling break route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

51. Advanced 051 — Grapple Slingshot (grounded entry)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Air
Dash
• Execution: Use the grapple slingshot route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

52. Advanced 052 — Ledge-to-Ledge Vault (buffered input chain)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Landing
Cancel
• Execution: Use the ledge-to-ledge vault route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

53. Advanced 053 — Momentum Redirect (mid-air direction correction)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Fast-Fall
• Execution: Use the momentum redirect route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

54. Advanced 054 — Vertical Shaft Climb (high-angle approach)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Grapple Release
• Execution: Use the vertical shaft climb route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

55. Advanced 055 — Low-Profile Launch (ceiling transfer)

• Sequence: Run → Slide → Vault → Jump → Dash → Double Jump
• Execution: Use the low-profile launch route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

56. Advanced 056 — Airborne Grapple Chain (grounded entry)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Wall Run
• Execution: Use the airborne grapple chain route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

57. Advanced 057 — Diagonal Wall Sprint (buffered input chain)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Opposite Wall Transfer
• Execution: Use the diagonal wall sprint route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

58. Advanced 058 — Falling-Speed Catch (mid-air direction correction)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Ledge Grab
• Execution: Use the falling-speed catch route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

59. Advanced 059 — Gravity Pinball (high-angle approach)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Grapple Reattach
• Execution: Use the gravity pinball route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

60. Advanced 060 — Ramp Rebound Chain (ceiling transfer)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Momentum Redirect
• Execution: Use the ramp rebound chain route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

61. Advanced 061 — Wall-to-Wall Relay (instant release)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Gravity Switch
• Execution: Use the wall-to-wall relay route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

62. Advanced 062 — Grapple Pendulum (late input timing)

• Sequence: Jump → Grapple → Swing → Release → Slide
• Execution: Use the grapple pendulum route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

63. Advanced 063 — Gravity Ceiling Transfer (short grapple swing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Release
• Execution: Use the gravity ceiling transfer route with short
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

64. Advanced 064 — Ramp-to-Air Launch (uphill entry)

• Sequence: Uphill entry → Run → Slide → Ramp → Jump → Double Jump
→ Air Dash
• Execution: Use the ramp-to-air launch route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

65. Advanced 065 — Vaulting Gauntlet (vertical exit)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Landing Cancel
• Execution: Use the vaulting gauntlet route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

66. Advanced 066 — Air Dash Weave (instant release)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Fast-Fall
• Execution: Use the air dash weave route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

67. Advanced 067 — Grapple-Wall Transfer (late input timing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Grapple Release
• Execution: Use the grapple-wall transfer route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

68. Advanced 068 — Reverse Gravity Drop (short grapple swing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Double Jump
• Execution: Use the reverse gravity drop route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

69. Advanced 069 — Triple Wall Rebound (uphill entry)

• Sequence: Uphill entry → Wall Run → Wall Jump → Opposite Wall →
Wall Run → Wall Jump
• Execution: Use the triple wall rebound route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

70. Advanced 070 — Slide-Ceiling Break (vertical exit)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Opposite Wall Transfer
• Execution: Use the slide-ceiling break route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

71. Advanced 071 — Grapple Slingshot (instant release)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Ledge
Grab
• Execution: Use the grapple slingshot route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

72. Advanced 072 — Ledge-to-Ledge Vault (late input timing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Grapple
Reattach
• Execution: Use the ledge-to-ledge vault route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

73. Advanced 073 — Momentum Redirect (short grapple swing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Momentum Redirect
• Execution: Use the momentum redirect route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

74. Advanced 074 — Vertical Shaft Climb (uphill entry)

• Sequence: Uphill entry → Wall Jump → Wall Run → Gravity Switch →
Ceiling Run → Double Jump → Wall Jump
• Execution: Use the vertical shaft climb route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

75. Advanced 075 — Low-Profile Launch (vertical exit)

• Sequence: Run → Slide → Vault → Jump → Dash → Vault
• Execution: Use the low-profile launch route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

76. Advanced 076 — Airborne Grapple Chain (instant release)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Ramp Launch
• Execution: Use the airborne grapple chain route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

77. Advanced 077 — Diagonal Wall Sprint (late input timing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ceiling Run
• Execution: Use the diagonal wall sprint route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

78. Advanced 078 — Falling-Speed Catch (short grapple swing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Directional Burst
• Execution: Use the falling-speed catch route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

79. Advanced 079 — Gravity Pinball (uphill entry)

• Sequence: Uphill entry → Gravity Switch → Wall Run → Gravity
Switch → Ceiling Run → Wall Jump → Wall Rebound
• Execution: Use the gravity pinball route with uphill entry. Plan
the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

80. Advanced 080 — Ramp Rebound Chain (vertical exit)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash
• Execution: Use the ramp rebound chain route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

81. Advanced 081 — Wall-to-Wall Relay (low-angle approach)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Double Jump
• Execution: Use the wall-to-wall relay route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

82. Advanced 082 — Grapple Pendulum (wide wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run
• Execution: Use the grapple pendulum route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

83. Advanced 083 — Gravity Ceiling Transfer (airborne entry)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Opposite Wall Transfer
• Execution: Use the gravity ceiling transfer route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

84. Advanced 084 — Ramp-to-Air Launch (reverse-direction exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ledge Grab
• Execution: Use the ramp-to-air launch route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

85. Advanced 085 — Vaulting Gauntlet (consecutive surface contacts)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Grapple
Reattach
• Execution: Use the vaulting gauntlet route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

86. Advanced 086 — Air Dash Weave (low-angle approach)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Momentum Redirect
• Execution: Use the air dash weave route with low-angle approach.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

87. Advanced 087 — Grapple-Wall Transfer (wide wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump
• Execution: Use the grapple-wall transfer route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

88. Advanced 088 — Reverse Gravity Drop (airborne entry)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Vault
• Execution: Use the reverse gravity drop route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

89. Advanced 089 — Triple Wall Rebound (reverse-direction exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Ramp Launch
• Execution: Use the triple wall rebound route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

90. Advanced 090 — Slide-Ceiling Break (consecutive surface contacts)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run
• Execution: Use the slide-ceiling break route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

91. Advanced 091 — Grapple Slingshot (low-angle approach)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Directional Burst
• Execution: Use the grapple slingshot route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

92. Advanced 092 — Ledge-to-Ledge Vault (wide wall transfer)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Wall
Rebound
• Execution: Use the ledge-to-ledge vault route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

93. Advanced 093 — Momentum Redirect (airborne entry)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
• Execution: Use the momentum redirect route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

94. Advanced 094 — Vertical Shaft Climb (reverse-direction exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Gravity Switch
• Execution: Use the vertical shaft climb route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

95. Advanced 095 — Low-Profile Launch (consecutive surface contacts)

• Sequence: Run → Slide → Vault → Jump → Dash → Slide
• Execution: Use the low-profile launch route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

96. Advanced 096 — Airborne Grapple Chain (low-angle approach)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release
• Execution: Use the airborne grapple chain route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

97. Advanced 097 — Diagonal Wall Sprint (wide wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Air Dash
• Execution: Use the diagonal wall sprint route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

98. Advanced 098 — Falling-Speed Catch (airborne entry)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Landing Cancel
• Execution: Use the falling-speed catch route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

99. Advanced 099 — Gravity Pinball (reverse-direction exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Fast-Fall
• Execution: Use the gravity pinball route with reverse-direction
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

100. Advanced 100 — Ramp Rebound Chain (consecutive surface contacts)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Grapple Release
• Execution: Use the ramp rebound chain route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it. ## Expert — 500
combos

High-skill route variations for difficult levels and speed-run
experimentation. Many require specific geometry, charge availability,
and carefully chosen exit direction.

1. Expert 001 — Wall-to-Wall Relay (perfect-window timing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Dash
• Execution: Use the wall-to-wall relay route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

2. Expert 002 — Grapple Pendulum (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Gravity Switch
• Execution: Use the grapple pendulum route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

3. Expert 003 — Gravity Ceiling Transfer (downhill entry)

• Sequence: Downhill entry → Run → Jump → Gravity Switch → Ceiling
Run → Wall Jump → Slide
• Execution: Use the gravity ceiling transfer route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

4. Expert 004 — Ramp-to-Air Launch (diagonal exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Release
• Execution: Use the ramp-to-air launch route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

5. Expert 005 — Vaulting Gauntlet (delayed release)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Air Dash
• Execution: Use the vaulting gauntlet route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

6. Expert 006 — Air Dash Weave (perfect-window timing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Landing Cancel
• Execution: Use the air dash weave route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

7. Expert 007 — Grapple-Wall Transfer (long grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Fast-Fall
• Execution: Use the grapple-wall transfer route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

8. Expert 008 — Reverse Gravity Drop (downhill entry)

• Sequence: Downhill entry → Run → Edge Drop → Gravity Switch →
Fall → Gravity Switch → Dash → Grapple Release
• Execution: Use the reverse gravity drop route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

9. Expert 009 — Triple Wall Rebound (diagonal exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Double Jump
• Execution: Use the triple wall rebound route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

10. Expert 010 — Slide-Ceiling Break (delayed release)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Wall Run
• Execution: Use the slide-ceiling break route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

11. Expert 011 — Grapple Slingshot (perfect-window timing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Opposite Wall Transfer
• Execution: Use the grapple slingshot route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

12. Expert 012 — Ledge-to-Ledge Vault (long grapple swing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Ledge
Grab
• Execution: Use the ledge-to-ledge vault route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

13. Expert 013 — Momentum Redirect (downhill entry)

• Sequence: Downhill entry → Dash → Wall Impact → Wall Jump →
Gravity Switch → Dash → Grapple Reattach
• Execution: Use the momentum redirect route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

14. Expert 014 — Vertical Shaft Climb (diagonal exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Momentum Redirect
• Execution: Use the vertical shaft climb route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

15. Expert 015 — Low-Profile Launch (delayed release)

• Sequence: Run → Slide → Vault → Jump → Dash → Wall Jump
• Execution: Use the low-profile launch route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

16. Expert 016 — Airborne Grapple Chain (perfect-window timing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Vault
• Execution: Use the airborne grapple chain route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

17. Expert 017 — Diagonal Wall Sprint (long grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ramp Launch
• Execution: Use the diagonal wall sprint route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

18. Expert 018 — Falling-Speed Catch (downhill entry)

• Sequence: Downhill entry → Edge Drop → Fall → Grapple → Swing →
Release → Dash → Ceiling Run
• Execution: Use the falling-speed catch route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

19. Expert 019 — Gravity Pinball (diagonal exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Directional Burst
• Execution: Use the gravity pinball route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

20. Expert 020 — Ramp Rebound Chain (delayed release)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Wall Rebound
• Execution: Use the ramp rebound chain route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

21. Expert 021 — Wall-to-Wall Relay (near-wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Grapple Release
• Execution: Use the wall-to-wall relay route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

22. Expert 022 — Grapple Pendulum (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Double Jump
• Execution: Use the grapple pendulum route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

23. Expert 023 — Gravity Ceiling Transfer (horizontal exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Wall Run
• Execution: Use the gravity ceiling transfer route with
horizontal exit. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

24. Expert 024 — Ramp-to-Air Launch (tight landing window)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Opposite
Wall Transfer
• Execution: Use the ramp-to-air launch route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

25. Expert 025 — Vaulting Gauntlet (early input timing)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ledge Grab
• Execution: Use the vaulting gauntlet route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

26. Expert 026 — Air Dash Weave (near-wall transfer)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Grapple Reattach
• Execution: Use the air dash weave route with near-wall transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

27. Expert 027 — Grapple-Wall Transfer (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Grapple → Swing →
Release → Wall Run → Wall Jump → Momentum Redirect
• Execution: Use the grapple-wall transfer route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

28. Expert 028 — Reverse Gravity Drop (horizontal exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Jump
• Execution: Use the reverse gravity drop route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

29. Expert 029 — Triple Wall Rebound (tight landing window)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Vault
• Execution: Use the triple wall rebound route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

30. Expert 030 — Slide-Ceiling Break (early input timing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Ramp Launch
• Execution: Use the slide-ceiling break route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

31. Expert 031 — Grapple Slingshot (near-wall transfer)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Ceiling Run
• Execution: Use the grapple slingshot route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

32. Expert 032 — Ledge-to-Ledge Vault (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Vault → Edge Drop →
Grapple → Release → Directional Burst
• Execution: Use the ledge-to-ledge vault route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

33. Expert 033 — Momentum Redirect (horizontal exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Wall Rebound
• Execution: Use the momentum redirect route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

34. Expert 034 — Vertical Shaft Climb (tight landing window)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Dash
• Execution: Use the vertical shaft climb route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

35. Expert 035 — Low-Profile Launch (early input timing)

• Sequence: Run → Slide → Vault → Jump → Dash → Gravity Switch
• Execution: Use the low-profile launch route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

36. Expert 036 — Airborne Grapple Chain (near-wall transfer)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Slide
• Execution: Use the airborne grapple chain route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

37. Expert 037 — Diagonal Wall Sprint (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Wall Run → Wall Jump →
Dash → Diagonal Exit → Release
• Execution: Use the diagonal wall sprint route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

38. Expert 038 — Falling-Speed Catch (horizontal exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Air Dash
• Execution: Use the falling-speed catch route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

39. Expert 039 — Gravity Pinball (tight landing window)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Landing Cancel
• Execution: Use the gravity pinball route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

40. Expert 040 — Ramp Rebound Chain (early input timing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Fast-Fall
• Execution: Use the ramp rebound chain route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

41. Expert 041 — Wall-to-Wall Relay (grounded entry)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
• Execution: Use the wall-to-wall relay route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

42. Expert 042 — Grapple Pendulum (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Vault
• Execution: Use the grapple pendulum route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

43. Expert 043 — Gravity Ceiling Transfer (mid-air direction correction)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Ramp Launch
• Execution: Use the gravity ceiling transfer route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

44. Expert 044 — Ramp-to-Air Launch (high-angle approach)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ceiling Run
• Execution: Use the ramp-to-air launch route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

45. Expert 045 — Vaulting Gauntlet (ceiling transfer)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Directional
Burst
• Execution: Use the vaulting gauntlet route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

46. Expert 046 — Air Dash Weave (grounded entry)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Rebound
• Execution: Use the air dash weave route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

47. Expert 047 — Grapple-Wall Transfer (buffered input chain)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Dash
• Execution: Use the grapple-wall transfer route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

48. Expert 048 — Reverse Gravity Drop (mid-air direction correction)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash
• Execution: Use the reverse gravity drop route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

49. Expert 049 — Triple Wall Rebound (high-angle approach)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Slide
• Execution: Use the triple wall rebound route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

50. Expert 050 — Slide-Ceiling Break (ceiling transfer)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Release
• Execution: Use the slide-ceiling break route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

51. Expert 051 — Grapple Slingshot (grounded entry)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Air
Dash
• Execution: Use the grapple slingshot route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

52. Expert 052 — Ledge-to-Ledge Vault (buffered input chain)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Landing
Cancel
• Execution: Use the ledge-to-ledge vault route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

53. Expert 053 — Momentum Redirect (mid-air direction correction)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Fast-Fall
• Execution: Use the momentum redirect route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

54. Expert 054 — Vertical Shaft Climb (high-angle approach)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Grapple Release
• Execution: Use the vertical shaft climb route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

55. Expert 055 — Low-Profile Launch (ceiling transfer)

• Sequence: Run → Slide → Vault → Jump → Dash → Double Jump
• Execution: Use the low-profile launch route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

56. Expert 056 — Airborne Grapple Chain (grounded entry)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Wall Run
• Execution: Use the airborne grapple chain route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

57. Expert 057 — Diagonal Wall Sprint (buffered input chain)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Opposite Wall Transfer
• Execution: Use the diagonal wall sprint route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

58. Expert 058 — Falling-Speed Catch (mid-air direction correction)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Ledge Grab
• Execution: Use the falling-speed catch route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

59. Expert 059 — Gravity Pinball (high-angle approach)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Grapple Reattach
• Execution: Use the gravity pinball route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

60. Expert 060 — Ramp Rebound Chain (ceiling transfer)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Momentum Redirect
• Execution: Use the ramp rebound chain route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

61. Expert 061 — Wall-to-Wall Relay (instant release)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Gravity Switch
• Execution: Use the wall-to-wall relay route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

62. Expert 062 — Grapple Pendulum (late input timing)

• Sequence: Jump → Grapple → Swing → Release → Slide
• Execution: Use the grapple pendulum route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

63. Expert 063 — Gravity Ceiling Transfer (short grapple swing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Release
• Execution: Use the gravity ceiling transfer route with short
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

64. Expert 064 — Ramp-to-Air Launch (uphill entry)

• Sequence: Uphill entry → Run → Slide → Ramp → Jump → Double Jump
→ Air Dash
• Execution: Use the ramp-to-air launch route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

65. Expert 065 — Vaulting Gauntlet (vertical exit)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Landing Cancel
• Execution: Use the vaulting gauntlet route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

66. Expert 066 — Air Dash Weave (instant release)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Fast-Fall
• Execution: Use the air dash weave route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

67. Expert 067 — Grapple-Wall Transfer (late input timing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Grapple Release
• Execution: Use the grapple-wall transfer route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

68. Expert 068 — Reverse Gravity Drop (short grapple swing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Double Jump
• Execution: Use the reverse gravity drop route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

69. Expert 069 — Triple Wall Rebound (uphill entry)

• Sequence: Uphill entry → Wall Run → Wall Jump → Opposite Wall →
Wall Run → Wall Jump
• Execution: Use the triple wall rebound route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

70. Expert 070 — Slide-Ceiling Break (vertical exit)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Opposite Wall Transfer
• Execution: Use the slide-ceiling break route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

71. Expert 071 — Grapple Slingshot (instant release)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Ledge
Grab
• Execution: Use the grapple slingshot route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

72. Expert 072 — Ledge-to-Ledge Vault (late input timing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Grapple
Reattach
• Execution: Use the ledge-to-ledge vault route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

73. Expert 073 — Momentum Redirect (short grapple swing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Momentum Redirect
• Execution: Use the momentum redirect route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

74. Expert 074 — Vertical Shaft Climb (uphill entry)

• Sequence: Uphill entry → Wall Jump → Wall Run → Gravity Switch →
Ceiling Run → Double Jump → Wall Jump
• Execution: Use the vertical shaft climb route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

75. Expert 075 — Low-Profile Launch (vertical exit)

• Sequence: Run → Slide → Vault → Jump → Dash → Vault
• Execution: Use the low-profile launch route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

76. Expert 076 — Airborne Grapple Chain (instant release)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Ramp Launch
• Execution: Use the airborne grapple chain route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

77. Expert 077 — Diagonal Wall Sprint (late input timing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ceiling Run
• Execution: Use the diagonal wall sprint route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

78. Expert 078 — Falling-Speed Catch (short grapple swing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Directional Burst
• Execution: Use the falling-speed catch route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

79. Expert 079 — Gravity Pinball (uphill entry)

• Sequence: Uphill entry → Gravity Switch → Wall Run → Gravity
Switch → Ceiling Run → Wall Jump → Wall Rebound
• Execution: Use the gravity pinball route with uphill entry. Plan
the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

80. Expert 080 — Ramp Rebound Chain (vertical exit)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash
• Execution: Use the ramp rebound chain route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

81. Expert 081 — Wall-to-Wall Relay (low-angle approach)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Double Jump
• Execution: Use the wall-to-wall relay route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

82. Expert 082 — Grapple Pendulum (wide wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run
• Execution: Use the grapple pendulum route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

83. Expert 083 — Gravity Ceiling Transfer (airborne entry)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Opposite Wall Transfer
• Execution: Use the gravity ceiling transfer route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

84. Expert 084 — Ramp-to-Air Launch (reverse-direction exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ledge Grab
• Execution: Use the ramp-to-air launch route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

85. Expert 085 — Vaulting Gauntlet (consecutive surface contacts)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Grapple
Reattach
• Execution: Use the vaulting gauntlet route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

86. Expert 086 — Air Dash Weave (low-angle approach)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Momentum Redirect
• Execution: Use the air dash weave route with low-angle approach.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

87. Expert 087 — Grapple-Wall Transfer (wide wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump
• Execution: Use the grapple-wall transfer route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

88. Expert 088 — Reverse Gravity Drop (airborne entry)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Vault
• Execution: Use the reverse gravity drop route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

89. Expert 089 — Triple Wall Rebound (reverse-direction exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Ramp Launch
• Execution: Use the triple wall rebound route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

90. Expert 090 — Slide-Ceiling Break (consecutive surface contacts)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run
• Execution: Use the slide-ceiling break route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

91. Expert 091 — Grapple Slingshot (low-angle approach)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Directional Burst
• Execution: Use the grapple slingshot route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

92. Expert 092 — Ledge-to-Ledge Vault (wide wall transfer)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Wall
Rebound
• Execution: Use the ledge-to-ledge vault route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

93. Expert 093 — Momentum Redirect (airborne entry)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
• Execution: Use the momentum redirect route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

94. Expert 094 — Vertical Shaft Climb (reverse-direction exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Gravity Switch
• Execution: Use the vertical shaft climb route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

95. Expert 095 — Low-Profile Launch (consecutive surface contacts)

• Sequence: Run → Slide → Vault → Jump → Dash → Slide
• Execution: Use the low-profile launch route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

96. Expert 096 — Airborne Grapple Chain (low-angle approach)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release
• Execution: Use the airborne grapple chain route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

97. Expert 097 — Diagonal Wall Sprint (wide wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Air Dash
• Execution: Use the diagonal wall sprint route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

98. Expert 098 — Falling-Speed Catch (airborne entry)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Landing Cancel
• Execution: Use the falling-speed catch route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

99. Expert 099 — Gravity Pinball (reverse-direction exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Fast-Fall
• Execution: Use the gravity pinball route with reverse-direction
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

100. Expert 100 — Ramp Rebound Chain (consecutive surface contacts)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Grapple Release
• Execution: Use the ramp rebound chain route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

101. Expert 101 — Wall-to-Wall Relay (downhill entry)

• Sequence: Downhill entry → Run → Wall Run → Wall Jump → Opposite
Wall → Wall Jump → Vault
• Execution: Use the wall-to-wall relay route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

102. Expert 102 — Grapple Pendulum (diagonal exit)

• Sequence: Jump → Grapple → Swing → Release → Ramp Launch
• Execution: Use the grapple pendulum route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

103. Expert 103 — Gravity Ceiling Transfer (delayed release)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
• Execution: Use the gravity ceiling transfer route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

104. Expert 104 — Ramp-to-Air Launch (perfect-window timing)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Directional
Burst
• Execution: Use the ramp-to-air launch route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

105. Expert 105 — Vaulting Gauntlet (long grapple swing)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Wall Rebound
• Execution: Use the vaulting gauntlet route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

106. Expert 106 — Air Dash Weave (downhill entry)

• Sequence: Downhill entry → Jump → Double Jump → Dash → Direction
Change → Dash
• Execution: Use the air dash weave route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

107. Expert 107 — Grapple-Wall Transfer (diagonal exit)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Gravity Switch
• Execution: Use the grapple-wall transfer route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

108. Expert 108 — Reverse Gravity Drop (delayed release)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Slide
• Execution: Use the reverse gravity drop route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

109. Expert 109 — Triple Wall Rebound (perfect-window timing)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Release
• Execution: Use the triple wall rebound route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

110. Expert 110 — Slide-Ceiling Break (long grapple swing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Air Dash
• Execution: Use the slide-ceiling break route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

111. Expert 111 — Grapple Slingshot (downhill entry)

• Sequence: Downhill entry → Run → Jump → Grapple → Swing → Dash →
Release → Landing Cancel
• Execution: Use the grapple slingshot route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

112. Expert 112 — Ledge-to-Ledge Vault (diagonal exit)

• Sequence: Run → Vault → Edge Drop → Grapple → Release →
Fast-Fall
• Execution: Use the ledge-to-ledge vault route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

113. Expert 113 — Momentum Redirect (delayed release)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Grapple Release
• Execution: Use the momentum redirect route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

114. Expert 114 — Vertical Shaft Climb (perfect-window timing)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump
• Execution: Use the vertical shaft climb route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

115. Expert 115 — Low-Profile Launch (long grapple swing)

• Sequence: Run → Slide → Vault → Jump → Dash → Wall Run
• Execution: Use the low-profile launch route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

116. Expert 116 — Airborne Grapple Chain (downhill entry)

• Sequence: Downhill entry → Jump → Double Jump → Grapple →
Release → Grapple → Release → Opposite Wall Transfer
• Execution: Use the airborne grapple chain route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

117. Expert 117 — Diagonal Wall Sprint (diagonal exit)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ledge Grab
• Execution: Use the diagonal wall sprint route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

118. Expert 118 — Falling-Speed Catch (delayed release)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Grapple Reattach
• Execution: Use the falling-speed catch route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

119. Expert 119 — Gravity Pinball (perfect-window timing)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Momentum Redirect
• Execution: Use the gravity pinball route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

120. Expert 120 — Ramp Rebound Chain (long grapple swing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash
• Execution: Use the ramp rebound chain route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

121. Expert 121 — Wall-to-Wall Relay (horizontal exit)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Slide
• Execution: Use the wall-to-wall relay route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

122. Expert 122 — Grapple Pendulum (tight landing window)

• Sequence: Jump → Grapple → Swing → Release
• Execution: Use the grapple pendulum route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

123. Expert 123 — Gravity Ceiling Transfer (early input timing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Air Dash
• Execution: Use the gravity ceiling transfer route with early
input timing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

124. Expert 124 — Ramp-to-Air Launch (near-wall transfer)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Landing
Cancel
• Execution: Use the ramp-to-air launch route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

125. Expert 125 — Vaulting Gauntlet (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Vault → Vault → Wall
Run → Dash → Fast-Fall
• Execution: Use the vaulting gauntlet route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

126. Expert 126 — Air Dash Weave (horizontal exit)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Grapple Release
• Execution: Use the air dash weave route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

127. Expert 127 — Grapple-Wall Transfer (tight landing window)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Double Jump
• Execution: Use the grapple-wall transfer route with tight
landing window. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

128. Expert 128 — Reverse Gravity Drop (early input timing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Run
• Execution: Use the reverse gravity drop route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

129. Expert 129 — Triple Wall Rebound (near-wall transfer)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Opposite Wall Transfer
• Execution: Use the triple wall rebound route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

130. Expert 130 — Slide-Ceiling Break (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Slide → Ramp → Gravity
Switch → Ceiling Run → Ledge Grab
• Execution: Use the slide-ceiling break route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

131. Expert 131 — Grapple Slingshot (horizontal exit)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Grapple Reattach
• Execution: Use the grapple slingshot route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

132. Expert 132 — Ledge-to-Ledge Vault (tight landing window)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Momentum
Redirect
• Execution: Use the ledge-to-ledge vault route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

133. Expert 133 — Momentum Redirect (early input timing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Wall Jump
• Execution: Use the momentum redirect route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

134. Expert 134 — Vertical Shaft Climb (near-wall transfer)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Vault
• Execution: Use the vertical shaft climb route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

135. Expert 135 — Low-Profile Launch (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Slide → Vault → Jump →
Dash → Ramp Launch
• Execution: Use the low-profile launch route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

136. Expert 136 — Airborne Grapple Chain (horizontal exit)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Ceiling Run
• Execution: Use the airborne grapple chain route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

137. Expert 137 — Diagonal Wall Sprint (tight landing window)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Directional Burst
• Execution: Use the diagonal wall sprint route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

138. Expert 138 — Falling-Speed Catch (early input timing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Wall Rebound
• Execution: Use the falling-speed catch route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

139. Expert 139 — Gravity Pinball (near-wall transfer)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Dash
• Execution: Use the gravity pinball route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

140. Expert 140 — Ramp Rebound Chain (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Slide → Ramp → Jump → Wall
Impact → Wall Jump → Dash → Gravity Switch
• Execution: Use the ramp rebound chain route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

141. Expert 141 — Wall-to-Wall Relay (mid-air direction correction)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Wall Run
• Execution: Use the wall-to-wall relay route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

142. Expert 142 — Grapple Pendulum (high-angle approach)

• Sequence: Jump → Grapple → Swing → Release → Opposite Wall
Transfer
• Execution: Use the grapple pendulum route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

143. Expert 143 — Gravity Ceiling Transfer (ceiling transfer)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Ledge Grab
• Execution: Use the gravity ceiling transfer route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

144. Expert 144 — Ramp-to-Air Launch (grounded entry)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Grapple
Reattach
• Execution: Use the ramp-to-air launch route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

145. Expert 145 — Vaulting Gauntlet (buffered input chain)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Momentum
Redirect
• Execution: Use the vaulting gauntlet route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

146. Expert 146 — Air Dash Weave (mid-air direction correction)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Jump
• Execution: Use the air dash weave route with mid-air direction
correction. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

147. Expert 147 — Grapple-Wall Transfer (high-angle approach)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Vault
• Execution: Use the grapple-wall transfer route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

148. Expert 148 — Reverse Gravity Drop (ceiling transfer)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Ramp Launch
• Execution: Use the reverse gravity drop route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

149. Expert 149 — Triple Wall Rebound (grounded entry)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Ceiling Run
• Execution: Use the triple wall rebound route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

150. Expert 150 — Slide-Ceiling Break (buffered input chain)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Directional Burst
• Execution: Use the slide-ceiling break route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

151. Expert 151 — Grapple Slingshot (mid-air direction correction)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Wall
Rebound
• Execution: Use the grapple slingshot route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

152. Expert 152 — Ledge-to-Ledge Vault (high-angle approach)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Dash
• Execution: Use the ledge-to-ledge vault route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

153. Expert 153 — Momentum Redirect (ceiling transfer)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
• Execution: Use the momentum redirect route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

154. Expert 154 — Vertical Shaft Climb (grounded entry)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Slide
• Execution: Use the vertical shaft climb route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

155. Expert 155 — Low-Profile Launch (buffered input chain)

• Sequence: Run → Slide → Vault → Jump → Dash → Release
• Execution: Use the low-profile launch route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

156. Expert 156 — Airborne Grapple Chain (mid-air direction correction)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Air Dash
• Execution: Use the airborne grapple chain route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

157. Expert 157 — Diagonal Wall Sprint (high-angle approach)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Landing Cancel
• Execution: Use the diagonal wall sprint route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

158. Expert 158 — Falling-Speed Catch (ceiling transfer)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Fast-Fall
• Execution: Use the falling-speed catch route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

159. Expert 159 — Gravity Pinball (grounded entry)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Grapple Release
• Execution: Use the gravity pinball route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

160. Expert 160 — Ramp Rebound Chain (buffered input chain)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Double Jump
• Execution: Use the ramp rebound chain route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

161. Expert 161 — Wall-to-Wall Relay (short grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Ramp Launch
• Execution: Use the wall-to-wall relay route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

162. Expert 162 — Grapple Pendulum (uphill entry)

• Sequence: Uphill entry → Jump → Grapple → Swing → Release →
Ceiling Run
• Execution: Use the grapple pendulum route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

163. Expert 163 — Gravity Ceiling Transfer (vertical exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Directional Burst
• Execution: Use the gravity ceiling transfer route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

164. Expert 164 — Ramp-to-Air Launch (instant release)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Wall Rebound
• Execution: Use the ramp-to-air launch route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

165. Expert 165 — Vaulting Gauntlet (late input timing)

• Sequence: Run → Vault → Vault → Wall Run → Dash
• Execution: Use the vaulting gauntlet route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

166. Expert 166 — Air Dash Weave (short grapple swing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Gravity Switch
• Execution: Use the air dash weave route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

167. Expert 167 — Grapple-Wall Transfer (uphill entry)

• Sequence: Uphill entry → Jump → Grapple → Swing → Release → Wall
Run → Wall Jump → Slide
• Execution: Use the grapple-wall transfer route with uphill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

168. Expert 168 — Reverse Gravity Drop (vertical exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Release
• Execution: Use the reverse gravity drop route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

169. Expert 169 — Triple Wall Rebound (instant release)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Air Dash
• Execution: Use the triple wall rebound route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

170. Expert 170 — Slide-Ceiling Break (late input timing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Landing Cancel
• Execution: Use the slide-ceiling break route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

171. Expert 171 — Grapple Slingshot (short grapple swing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Fast-Fall
• Execution: Use the grapple slingshot route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

172. Expert 172 — Ledge-to-Ledge Vault (uphill entry)

• Sequence: Uphill entry → Run → Vault → Edge Drop → Grapple →
Release → Grapple Release
• Execution: Use the ledge-to-ledge vault route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

173. Expert 173 — Momentum Redirect (vertical exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Double Jump
• Execution: Use the momentum redirect route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

174. Expert 174 — Vertical Shaft Climb (instant release)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Wall Run
• Execution: Use the vertical shaft climb route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

175. Expert 175 — Low-Profile Launch (late input timing)

• Sequence: Run → Slide → Vault → Jump → Dash → Opposite Wall
Transfer
• Execution: Use the low-profile launch route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

176. Expert 176 — Airborne Grapple Chain (short grapple swing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Ledge Grab
• Execution: Use the airborne grapple chain route with short
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

177. Expert 177 — Diagonal Wall Sprint (uphill entry)

• Sequence: Uphill entry → Run → Wall Run → Wall Jump → Dash →
Diagonal Exit → Grapple Reattach
• Execution: Use the diagonal wall sprint route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

178. Expert 178 — Falling-Speed Catch (vertical exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Momentum Redirect
• Execution: Use the falling-speed catch route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

179. Expert 179 — Gravity Pinball (instant release)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump
• Execution: Use the gravity pinball route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

180. Expert 180 — Ramp Rebound Chain (late input timing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Vault
• Execution: Use the ramp rebound chain route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

181. Expert 181 — Wall-to-Wall Relay (airborne entry)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Release
• Execution: Use the wall-to-wall relay route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

182. Expert 182 — Grapple Pendulum (reverse-direction exit)

• Sequence: Jump → Grapple → Swing → Release → Air Dash
• Execution: Use the grapple pendulum route with reverse-direction
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

183. Expert 183 — Gravity Ceiling Transfer (consecutive surface contacts)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Landing Cancel
• Execution: Use the gravity ceiling transfer route with
consecutive surface contacts. Plan the next surface before
committing, preserve velocity through transitions, and only expect a
speed gain when the level geometry and exit direction support it.

184. Expert 184 — Ramp-to-Air Launch (low-angle approach)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Fast-Fall
• Execution: Use the ramp-to-air launch route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

185. Expert 185 — Vaulting Gauntlet (wide wall transfer)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Grapple
Release
• Execution: Use the vaulting gauntlet route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

186. Expert 186 — Air Dash Weave (airborne entry)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Double Jump
• Execution: Use the air dash weave route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

187. Expert 187 — Grapple-Wall Transfer (reverse-direction exit)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump
• Execution: Use the grapple-wall transfer route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

188. Expert 188 — Reverse Gravity Drop (consecutive surface contacts)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Opposite Wall Transfer
• Execution: Use the reverse gravity drop route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

189. Expert 189 — Triple Wall Rebound (low-angle approach)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Ledge Grab
• Execution: Use the triple wall rebound route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

190. Expert 190 — Slide-Ceiling Break (wide wall transfer)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Grapple Reattach
• Execution: Use the slide-ceiling break route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

191. Expert 191 — Grapple Slingshot (airborne entry)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Momentum Redirect
• Execution: Use the grapple slingshot route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

192. Expert 192 — Ledge-to-Ledge Vault (reverse-direction exit)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Wall
Jump
• Execution: Use the ledge-to-ledge vault route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

193. Expert 193 — Momentum Redirect (consecutive surface contacts)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Vault
• Execution: Use the momentum redirect route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

194. Expert 194 — Vertical Shaft Climb (low-angle approach)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Ramp Launch
• Execution: Use the vertical shaft climb route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

195. Expert 195 — Low-Profile Launch (wide wall transfer)

• Sequence: Run → Slide → Vault → Jump → Dash → Ceiling Run
• Execution: Use the low-profile launch route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

196. Expert 196 — Airborne Grapple Chain (airborne entry)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Directional Burst
• Execution: Use the airborne grapple chain route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

197. Expert 197 — Diagonal Wall Sprint (reverse-direction exit)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Wall Rebound
• Execution: Use the diagonal wall sprint route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

198. Expert 198 — Falling-Speed Catch (consecutive surface contacts)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash
• Execution: Use the falling-speed catch route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

199. Expert 199 — Gravity Pinball (low-angle approach)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Gravity Switch
• Execution: Use the gravity pinball route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

200. Expert 200 — Ramp Rebound Chain (wide wall transfer)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Slide
• Execution: Use the ramp rebound chain route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

201. Expert 201 — Wall-to-Wall Relay (delayed release)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Opposite Wall Transfer
• Execution: Use the wall-to-wall relay route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

202. Expert 202 — Grapple Pendulum (perfect-window timing)

• Sequence: Jump → Grapple → Swing → Release → Ledge Grab
• Execution: Use the grapple pendulum route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

203. Expert 203 — Gravity Ceiling Transfer (long grapple swing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Grapple Reattach
• Execution: Use the gravity ceiling transfer route with long
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

204. Expert 204 — Ramp-to-Air Launch (downhill entry)

• Sequence: Downhill entry → Run → Slide → Ramp → Jump → Double
Jump → Momentum Redirect
• Execution: Use the ramp-to-air launch route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

205. Expert 205 — Vaulting Gauntlet (diagonal exit)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Wall Jump
• Execution: Use the vaulting gauntlet route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

206. Expert 206 — Air Dash Weave (delayed release)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Vault
• Execution: Use the air dash weave route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

207. Expert 207 — Grapple-Wall Transfer (perfect-window timing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Ramp Launch
• Execution: Use the grapple-wall transfer route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

208. Expert 208 — Reverse Gravity Drop (long grapple swing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Ceiling Run
• Execution: Use the reverse gravity drop route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

209. Expert 209 — Triple Wall Rebound (downhill entry)

• Sequence: Downhill entry → Wall Run → Wall Jump → Opposite Wall
→ Wall Run → Wall Jump → Directional Burst
• Execution: Use the triple wall rebound route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

210. Expert 210 — Slide-Ceiling Break (diagonal exit)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Wall Rebound
• Execution: Use the slide-ceiling break route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

211. Expert 211 — Grapple Slingshot (delayed release)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release
• Execution: Use the grapple slingshot route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

212. Expert 212 — Ledge-to-Ledge Vault (perfect-window timing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Gravity
Switch
• Execution: Use the ledge-to-ledge vault route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

213. Expert 213 — Momentum Redirect (long grapple swing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Slide
• Execution: Use the momentum redirect route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

214. Expert 214 — Vertical Shaft Climb (downhill entry)

• Sequence: Downhill entry → Wall Jump → Wall Run → Gravity Switch
→ Ceiling Run → Double Jump → Release
• Execution: Use the vertical shaft climb route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

215. Expert 215 — Low-Profile Launch (diagonal exit)

• Sequence: Run → Slide → Vault → Jump → Dash → Air Dash
• Execution: Use the low-profile launch route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

216. Expert 216 — Airborne Grapple Chain (delayed release)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Landing Cancel
• Execution: Use the airborne grapple chain route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

217. Expert 217 — Diagonal Wall Sprint (perfect-window timing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Fast-Fall
• Execution: Use the diagonal wall sprint route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

218. Expert 218 — Falling-Speed Catch (long grapple swing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Grapple Release
• Execution: Use the falling-speed catch route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

219. Expert 219 — Gravity Pinball (downhill entry)

• Sequence: Downhill entry → Gravity Switch → Wall Run → Gravity
Switch → Ceiling Run → Wall Jump → Double Jump
• Execution: Use the gravity pinball route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

220. Expert 220 — Ramp Rebound Chain (diagonal exit)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Wall Run
• Execution: Use the ramp rebound chain route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

221. Expert 221 — Wall-to-Wall Relay (early input timing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Ceiling Run
• Execution: Use the wall-to-wall relay route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

222. Expert 222 — Grapple Pendulum (near-wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Directional Burst
• Execution: Use the grapple pendulum route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

223. Expert 223 — Gravity Ceiling Transfer (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Jump → Gravity Switch →
Ceiling Run → Wall Jump → Wall Rebound
• Execution: Use the gravity ceiling transfer route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

224. Expert 224 — Ramp-to-Air Launch (horizontal exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Dash
• Execution: Use the ramp-to-air launch route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

225. Expert 225 — Vaulting Gauntlet (tight landing window)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Gravity Switch
• Execution: Use the vaulting gauntlet route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

226. Expert 226 — Air Dash Weave (early input timing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Slide
• Execution: Use the air dash weave route with early input timing.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

227. Expert 227 — Grapple-Wall Transfer (near-wall transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Release
• Execution: Use the grapple-wall transfer route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

228. Expert 228 — Reverse Gravity Drop (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Edge Drop → Gravity
Switch → Fall → Gravity Switch → Dash → Air Dash
• Execution: Use the reverse gravity drop route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

229. Expert 229 — Triple Wall Rebound (horizontal exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Landing Cancel
• Execution: Use the triple wall rebound route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

230. Expert 230 — Slide-Ceiling Break (tight landing window)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Fast-Fall
• Execution: Use the slide-ceiling break route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

231. Expert 231 — Grapple Slingshot (early input timing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Grapple Release
• Execution: Use the grapple slingshot route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

232. Expert 232 — Ledge-to-Ledge Vault (near-wall transfer)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Double
Jump
• Execution: Use the ledge-to-ledge vault route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

233. Expert 233 — Momentum Redirect (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Dash → Wall Impact → Wall
Jump → Gravity Switch → Dash → Wall Run
• Execution: Use the momentum redirect route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

234. Expert 234 — Vertical Shaft Climb (horizontal exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Opposite Wall Transfer
• Execution: Use the vertical shaft climb route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

235. Expert 235 — Low-Profile Launch (tight landing window)

• Sequence: Run → Slide → Vault → Jump → Dash → Ledge Grab
• Execution: Use the low-profile launch route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

236. Expert 236 — Airborne Grapple Chain (early input timing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Grapple Reattach
• Execution: Use the airborne grapple chain route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

237. Expert 237 — Diagonal Wall Sprint (near-wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Momentum Redirect
• Execution: Use the diagonal wall sprint route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

238. Expert 238 — Falling-Speed Catch (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Edge Drop → Fall → Grapple →
Swing → Release → Dash → Wall Jump
• Execution: Use the falling-speed catch route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

239. Expert 239 — Gravity Pinball (horizontal exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Vault
• Execution: Use the gravity pinball route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

240. Expert 240 — Ramp Rebound Chain (tight landing window)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Ramp Launch
• Execution: Use the ramp rebound chain route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

241. Expert 241 — Wall-to-Wall Relay (ceiling transfer)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Air Dash
• Execution: Use the wall-to-wall relay route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

242. Expert 242 — Grapple Pendulum (grounded entry)

• Sequence: Jump → Grapple → Swing → Release → Landing Cancel
• Execution: Use the grapple pendulum route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

243. Expert 243 — Gravity Ceiling Transfer (buffered input chain)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Fast-Fall
• Execution: Use the gravity ceiling transfer route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

244. Expert 244 — Ramp-to-Air Launch (mid-air direction correction)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Grapple
Release
• Execution: Use the ramp-to-air launch route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

245. Expert 245 — Vaulting Gauntlet (high-angle approach)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Double Jump
• Execution: Use the vaulting gauntlet route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

246. Expert 246 — Air Dash Weave (ceiling transfer)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Run
• Execution: Use the air dash weave route with ceiling transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

247. Expert 247 — Grapple-Wall Transfer (grounded entry)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Opposite Wall Transfer
• Execution: Use the grapple-wall transfer route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

248. Expert 248 — Reverse Gravity Drop (buffered input chain)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Ledge Grab
• Execution: Use the reverse gravity drop route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

249. Expert 249 — Triple Wall Rebound (mid-air direction correction)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Grapple Reattach
• Execution: Use the triple wall rebound route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

250. Expert 250 — Slide-Ceiling Break (high-angle approach)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Momentum Redirect
• Execution: Use the slide-ceiling break route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

251. Expert 251 — Grapple Slingshot (ceiling transfer)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Wall
Jump
• Execution: Use the grapple slingshot route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

252. Expert 252 — Ledge-to-Ledge Vault (grounded entry)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Vault
• Execution: Use the ledge-to-ledge vault route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

253. Expert 253 — Momentum Redirect (buffered input chain)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Ramp Launch
• Execution: Use the momentum redirect route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

254. Expert 254 — Vertical Shaft Climb (mid-air direction correction)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump
• Execution: Use the vertical shaft climb route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

255. Expert 255 — Low-Profile Launch (high-angle approach)

• Sequence: Run → Slide → Vault → Jump → Dash → Directional Burst
• Execution: Use the low-profile launch route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

256. Expert 256 — Airborne Grapple Chain (ceiling transfer)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Wall Rebound
• Execution: Use the airborne grapple chain route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

257. Expert 257 — Diagonal Wall Sprint (grounded entry)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit
• Execution: Use the diagonal wall sprint route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

258. Expert 258 — Falling-Speed Catch (buffered input chain)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Gravity Switch
• Execution: Use the falling-speed catch route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

259. Expert 259 — Gravity Pinball (mid-air direction correction)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Slide
• Execution: Use the gravity pinball route with mid-air direction
correction. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

260. Expert 260 — Ramp Rebound Chain (high-angle approach)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Release
• Execution: Use the ramp rebound chain route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

261. Expert 261 — Wall-to-Wall Relay (vertical exit)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Ledge Grab
• Execution: Use the wall-to-wall relay route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

262. Expert 262 — Grapple Pendulum (instant release)

• Sequence: Jump → Grapple → Swing → Release → Grapple Reattach
• Execution: Use the grapple pendulum route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

263. Expert 263 — Gravity Ceiling Transfer (late input timing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Momentum Redirect
• Execution: Use the gravity ceiling transfer route with late
input timing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

264. Expert 264 — Ramp-to-Air Launch (short grapple swing)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Wall Jump
• Execution: Use the ramp-to-air launch route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

265. Expert 265 — Vaulting Gauntlet (uphill entry)

• Sequence: Uphill entry → Run → Vault → Vault → Wall Run → Dash →
Vault
• Execution: Use the vaulting gauntlet route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

266. Expert 266 — Air Dash Weave (vertical exit)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Ramp Launch
• Execution: Use the air dash weave route with vertical exit. Plan
the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

267. Expert 267 — Grapple-Wall Transfer (instant release)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Ceiling Run
• Execution: Use the grapple-wall transfer route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

268. Expert 268 — Reverse Gravity Drop (late input timing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Directional Burst
• Execution: Use the reverse gravity drop route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

269. Expert 269 — Triple Wall Rebound (short grapple swing)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Wall Rebound
• Execution: Use the triple wall rebound route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

270. Expert 270 — Slide-Ceiling Break (uphill entry)

• Sequence: Uphill entry → Run → Slide → Ramp → Gravity Switch →
Ceiling Run → Dash
• Execution: Use the slide-ceiling break route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

271. Expert 271 — Grapple Slingshot (vertical exit)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Gravity Switch
• Execution: Use the grapple slingshot route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

272. Expert 272 — Ledge-to-Ledge Vault (instant release)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Slide
• Execution: Use the ledge-to-ledge vault route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

273. Expert 273 — Momentum Redirect (late input timing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Release
• Execution: Use the momentum redirect route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

274. Expert 274 — Vertical Shaft Climb (short grapple swing)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Air Dash
• Execution: Use the vertical shaft climb route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

275. Expert 275 — Low-Profile Launch (uphill entry)

• Sequence: Uphill entry → Run → Slide → Vault → Jump → Dash →
Landing Cancel
• Execution: Use the low-profile launch route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

276. Expert 276 — Airborne Grapple Chain (vertical exit)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Fast-Fall
• Execution: Use the airborne grapple chain route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

277. Expert 277 — Diagonal Wall Sprint (instant release)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Grapple Release
• Execution: Use the diagonal wall sprint route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

278. Expert 278 — Falling-Speed Catch (late input timing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Double Jump
• Execution: Use the falling-speed catch route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

279. Expert 279 — Gravity Pinball (short grapple swing)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Wall Run
• Execution: Use the gravity pinball route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

280. Expert 280 — Ramp Rebound Chain (uphill entry)

• Sequence: Uphill entry → Slide → Ramp → Jump → Wall Impact →
Wall Jump → Dash → Opposite Wall Transfer
• Execution: Use the ramp rebound chain route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

281. Expert 281 — Wall-to-Wall Relay (consecutive surface contacts)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Directional Burst
• Execution: Use the wall-to-wall relay route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

282. Expert 282 — Grapple Pendulum (low-angle approach)

• Sequence: Jump → Grapple → Swing → Release → Wall Rebound
• Execution: Use the grapple pendulum route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

283. Expert 283 — Gravity Ceiling Transfer (wide wall transfer)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Dash
• Execution: Use the gravity ceiling transfer route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

284. Expert 284 — Ramp-to-Air Launch (airborne entry)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Gravity
Switch
• Execution: Use the ramp-to-air launch route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

285. Expert 285 — Vaulting Gauntlet (reverse-direction exit)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Slide
• Execution: Use the vaulting gauntlet route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

286. Expert 286 — Air Dash Weave (consecutive surface contacts)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Release
• Execution: Use the air dash weave route with consecutive surface
contacts. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

287. Expert 287 — Grapple-Wall Transfer (low-angle approach)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Air Dash
• Execution: Use the grapple-wall transfer route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

288. Expert 288 — Reverse Gravity Drop (wide wall transfer)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Landing Cancel
• Execution: Use the reverse gravity drop route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

289. Expert 289 — Triple Wall Rebound (airborne entry)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Fast-Fall
• Execution: Use the triple wall rebound route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

290. Expert 290 — Slide-Ceiling Break (reverse-direction exit)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Grapple Release
• Execution: Use the slide-ceiling break route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

291. Expert 291 — Grapple Slingshot (consecutive surface contacts)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Double
Jump
• Execution: Use the grapple slingshot route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

292. Expert 292 — Ledge-to-Ledge Vault (low-angle approach)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Wall Run
• Execution: Use the ledge-to-ledge vault route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

293. Expert 293 — Momentum Redirect (wide wall transfer)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Opposite Wall Transfer
• Execution: Use the momentum redirect route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

294. Expert 294 — Vertical Shaft Climb (airborne entry)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Ledge Grab
• Execution: Use the vertical shaft climb route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

295. Expert 295 — Low-Profile Launch (reverse-direction exit)

• Sequence: Run → Slide → Vault → Jump → Dash → Grapple Reattach
• Execution: Use the low-profile launch route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

296. Expert 296 — Airborne Grapple Chain (consecutive surface contacts)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Momentum Redirect
• Execution: Use the airborne grapple chain route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

297. Expert 297 — Diagonal Wall Sprint (low-angle approach)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Wall Jump
• Execution: Use the diagonal wall sprint route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

298. Expert 298 — Falling-Speed Catch (wide wall transfer)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Vault
• Execution: Use the falling-speed catch route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

299. Expert 299 — Gravity Pinball (airborne entry)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Ramp Launch
• Execution: Use the gravity pinball route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

300. Expert 300 — Ramp Rebound Chain (reverse-direction exit)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Ceiling Run
• Execution: Use the ramp rebound chain route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

301. Expert 301 — Wall-to-Wall Relay (long grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Landing Cancel
• Execution: Use the wall-to-wall relay route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

302. Expert 302 — Grapple Pendulum (downhill entry)

• Sequence: Downhill entry → Jump → Grapple → Swing → Release →
Fast-Fall
• Execution: Use the grapple pendulum route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

303. Expert 303 — Gravity Ceiling Transfer (diagonal exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Grapple Release
• Execution: Use the gravity ceiling transfer route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

304. Expert 304 — Ramp-to-Air Launch (delayed release)

• Sequence: Run → Slide → Ramp → Jump → Double Jump
• Execution: Use the ramp-to-air launch route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

305. Expert 305 — Vaulting Gauntlet (perfect-window timing)

• Sequence: Run → Vault → Vault → Wall Run → Dash
• Execution: Use the vaulting gauntlet route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

306. Expert 306 — Air Dash Weave (long grapple swing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Opposite Wall Transfer
• Execution: Use the air dash weave route with long grapple swing.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

307. Expert 307 — Grapple-Wall Transfer (downhill entry)

• Sequence: Downhill entry → Jump → Grapple → Swing → Release →
Wall Run → Wall Jump → Ledge Grab
• Execution: Use the grapple-wall transfer route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

308. Expert 308 — Reverse Gravity Drop (diagonal exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Grapple Reattach
• Execution: Use the reverse gravity drop route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

309. Expert 309 — Triple Wall Rebound (delayed release)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Momentum Redirect
• Execution: Use the triple wall rebound route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

310. Expert 310 — Slide-Ceiling Break (perfect-window timing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Wall Jump
• Execution: Use the slide-ceiling break route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

311. Expert 311 — Grapple Slingshot (long grapple swing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Vault
• Execution: Use the grapple slingshot route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

312. Expert 312 — Ledge-to-Ledge Vault (downhill entry)

• Sequence: Downhill entry → Run → Vault → Edge Drop → Grapple →
Release → Ramp Launch
• Execution: Use the ledge-to-ledge vault route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

313. Expert 313 — Momentum Redirect (diagonal exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Ceiling Run
• Execution: Use the momentum redirect route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

314. Expert 314 — Vertical Shaft Climb (delayed release)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Directional Burst
• Execution: Use the vertical shaft climb route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

315. Expert 315 — Low-Profile Launch (perfect-window timing)

• Sequence: Run → Slide → Vault → Jump → Dash → Wall Rebound
• Execution: Use the low-profile launch route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

316. Expert 316 — Airborne Grapple Chain (long grapple swing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Dash
• Execution: Use the airborne grapple chain route with long
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

317. Expert 317 — Diagonal Wall Sprint (downhill entry)

• Sequence: Downhill entry → Run → Wall Run → Wall Jump → Dash →
Diagonal Exit → Gravity Switch
• Execution: Use the diagonal wall sprint route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

318. Expert 318 — Falling-Speed Catch (diagonal exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Slide
• Execution: Use the falling-speed catch route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

319. Expert 319 — Gravity Pinball (delayed release)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Release
• Execution: Use the gravity pinball route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

320. Expert 320 — Ramp Rebound Chain (perfect-window timing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Air Dash
• Execution: Use the ramp rebound chain route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

321. Expert 321 — Wall-to-Wall Relay (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Wall Run → Wall Jump →
Opposite Wall → Wall Jump → Grapple Reattach
• Execution: Use the wall-to-wall relay route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

322. Expert 322 — Grapple Pendulum (horizontal exit)

• Sequence: Jump → Grapple → Swing → Release → Momentum Redirect
• Execution: Use the grapple pendulum route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

323. Expert 323 — Gravity Ceiling Transfer (tight landing window)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
• Execution: Use the gravity ceiling transfer route with tight
landing window. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

324. Expert 324 — Ramp-to-Air Launch (early input timing)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Vault
• Execution: Use the ramp-to-air launch route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

325. Expert 325 — Vaulting Gauntlet (near-wall transfer)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ramp Launch
• Execution: Use the vaulting gauntlet route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

326. Expert 326 — Air Dash Weave (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Double Jump → Dash →
Direction Change → Dash → Ceiling Run
• Execution: Use the air dash weave route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

327. Expert 327 — Grapple-Wall Transfer (horizontal exit)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Directional Burst
• Execution: Use the grapple-wall transfer route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

328. Expert 328 — Reverse Gravity Drop (tight landing window)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Rebound
• Execution: Use the reverse gravity drop route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

329. Expert 329 — Triple Wall Rebound (early input timing)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Dash
• Execution: Use the triple wall rebound route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

330. Expert 330 — Slide-Ceiling Break (near-wall transfer)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run
• Execution: Use the slide-ceiling break route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

331. Expert 331 — Grapple Slingshot (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Jump → Grapple → Swing
→ Dash → Release → Slide
• Execution: Use the grapple slingshot route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

332. Expert 332 — Ledge-to-Ledge Vault (horizontal exit)

• Sequence: Run → Vault → Edge Drop → Grapple → Release
• Execution: Use the ledge-to-ledge vault route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

333. Expert 333 — Momentum Redirect (tight landing window)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Air Dash
• Execution: Use the momentum redirect route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

334. Expert 334 — Vertical Shaft Climb (early input timing)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Landing Cancel
• Execution: Use the vertical shaft climb route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

335. Expert 335 — Low-Profile Launch (near-wall transfer)

• Sequence: Run → Slide → Vault → Jump → Dash → Fast-Fall
• Execution: Use the low-profile launch route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

336. Expert 336 — Airborne Grapple Chain (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Jump → Double Jump → Grapple
→ Release → Grapple → Release → Grapple Release
• Execution: Use the airborne grapple chain route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

337. Expert 337 — Diagonal Wall Sprint (horizontal exit)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Double Jump
• Execution: Use the diagonal wall sprint route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

338. Expert 338 — Falling-Speed Catch (tight landing window)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Wall Run
• Execution: Use the falling-speed catch route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

339. Expert 339 — Gravity Pinball (early input timing)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Opposite Wall Transfer
• Execution: Use the gravity pinball route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

340. Expert 340 — Ramp Rebound Chain (near-wall transfer)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Ledge Grab
• Execution: Use the ramp rebound chain route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

341. Expert 341 — Wall-to-Wall Relay (buffered input chain)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Wall Rebound
• Execution: Use the wall-to-wall relay route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

342. Expert 342 — Grapple Pendulum (mid-air direction correction)

• Sequence: Jump → Grapple → Swing → Release → Dash
• Execution: Use the grapple pendulum route with mid-air direction
correction. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

343. Expert 343 — Gravity Ceiling Transfer (high-angle approach)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Gravity Switch
• Execution: Use the gravity ceiling transfer route with
high-angle approach. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

344. Expert 344 — Ramp-to-Air Launch (ceiling transfer)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Slide
• Execution: Use the ramp-to-air launch route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

345. Expert 345 — Vaulting Gauntlet (grounded entry)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Release
• Execution: Use the vaulting gauntlet route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

346. Expert 346 — Air Dash Weave (buffered input chain)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Air Dash
• Execution: Use the air dash weave route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

347. Expert 347 — Grapple-Wall Transfer (mid-air direction correction)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Landing Cancel
• Execution: Use the grapple-wall transfer route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

348. Expert 348 — Reverse Gravity Drop (high-angle approach)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Fast-Fall
• Execution: Use the reverse gravity drop route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

349. Expert 349 — Triple Wall Rebound (ceiling transfer)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Grapple Release
• Execution: Use the triple wall rebound route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

350. Expert 350 — Slide-Ceiling Break (grounded entry)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Double Jump
• Execution: Use the slide-ceiling break route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

351. Expert 351 — Grapple Slingshot (buffered input chain)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Wall
Run
• Execution: Use the grapple slingshot route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

352. Expert 352 — Ledge-to-Ledge Vault (mid-air direction correction)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Opposite
Wall Transfer
• Execution: Use the ledge-to-ledge vault route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

353. Expert 353 — Momentum Redirect (high-angle approach)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Ledge Grab
• Execution: Use the momentum redirect route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

354. Expert 354 — Vertical Shaft Climb (ceiling transfer)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Grapple Reattach
• Execution: Use the vertical shaft climb route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

355. Expert 355 — Low-Profile Launch (grounded entry)

• Sequence: Run → Slide → Vault → Jump → Dash → Momentum Redirect
• Execution: Use the low-profile launch route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

356. Expert 356 — Airborne Grapple Chain (buffered input chain)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Wall Jump
• Execution: Use the airborne grapple chain route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

357. Expert 357 — Diagonal Wall Sprint (mid-air direction correction)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Vault
• Execution: Use the diagonal wall sprint route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

358. Expert 358 — Falling-Speed Catch (high-angle approach)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Ramp Launch
• Execution: Use the falling-speed catch route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

359. Expert 359 — Gravity Pinball (ceiling transfer)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump
• Execution: Use the gravity pinball route with ceiling transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

360. Expert 360 — Ramp Rebound Chain (grounded entry)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Directional Burst
• Execution: Use the ramp rebound chain route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

361. Expert 361 — Wall-to-Wall Relay (late input timing)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Fast-Fall
• Execution: Use the wall-to-wall relay route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

362. Expert 362 — Grapple Pendulum (short grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Grapple Release
• Execution: Use the grapple pendulum route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

363. Expert 363 — Gravity Ceiling Transfer (uphill entry)

• Sequence: Uphill entry → Run → Jump → Gravity Switch → Ceiling
Run → Wall Jump → Double Jump
• Execution: Use the gravity ceiling transfer route with uphill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

364. Expert 364 — Ramp-to-Air Launch (vertical exit)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Wall Run
• Execution: Use the ramp-to-air launch route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

365. Expert 365 — Vaulting Gauntlet (instant release)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Opposite Wall
Transfer
• Execution: Use the vaulting gauntlet route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

366. Expert 366 — Air Dash Weave (late input timing)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Ledge Grab
• Execution: Use the air dash weave route with late input timing.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

367. Expert 367 — Grapple-Wall Transfer (short grapple swing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Grapple Reattach
• Execution: Use the grapple-wall transfer route with short
grapple swing. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

368. Expert 368 — Reverse Gravity Drop (uphill entry)

• Sequence: Uphill entry → Run → Edge Drop → Gravity Switch → Fall
→ Gravity Switch → Dash → Momentum Redirect
• Execution: Use the reverse gravity drop route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

369. Expert 369 — Triple Wall Rebound (vertical exit)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump
• Execution: Use the triple wall rebound route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

370. Expert 370 — Slide-Ceiling Break (instant release)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Vault
• Execution: Use the slide-ceiling break route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

371. Expert 371 — Grapple Slingshot (late input timing)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Ramp
Launch
• Execution: Use the grapple slingshot route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

372. Expert 372 — Ledge-to-Ledge Vault (short grapple swing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Ceiling
Run
• Execution: Use the ledge-to-ledge vault route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

373. Expert 373 — Momentum Redirect (uphill entry)

• Sequence: Uphill entry → Dash → Wall Impact → Wall Jump →
Gravity Switch → Dash → Directional Burst
• Execution: Use the momentum redirect route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

374. Expert 374 — Vertical Shaft Climb (vertical exit)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Wall Rebound
• Execution: Use the vertical shaft climb route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

375. Expert 375 — Low-Profile Launch (instant release)

• Sequence: Run → Slide → Vault → Jump → Dash
• Execution: Use the low-profile launch route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

376. Expert 376 — Airborne Grapple Chain (late input timing)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Gravity Switch
• Execution: Use the airborne grapple chain route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

377. Expert 377 — Diagonal Wall Sprint (short grapple swing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Slide
• Execution: Use the diagonal wall sprint route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

378. Expert 378 — Falling-Speed Catch (uphill entry)

• Sequence: Uphill entry → Edge Drop → Fall → Grapple → Swing →
Release → Dash
• Execution: Use the falling-speed catch route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

379. Expert 379 — Gravity Pinball (vertical exit)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Air Dash
• Execution: Use the gravity pinball route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

380. Expert 380 — Ramp Rebound Chain (instant release)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Landing Cancel
• Execution: Use the ramp rebound chain route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

381. Expert 381 — Wall-to-Wall Relay (wide wall transfer)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Momentum Redirect
• Execution: Use the wall-to-wall relay route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

382. Expert 382 — Grapple Pendulum (airborne entry)

• Sequence: Jump → Grapple → Swing → Release → Wall Jump
• Execution: Use the grapple pendulum route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

383. Expert 383 — Gravity Ceiling Transfer (reverse-direction exit)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Vault
• Execution: Use the gravity ceiling transfer route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

384. Expert 384 — Ramp-to-Air Launch (consecutive surface contacts)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ramp Launch
• Execution: Use the ramp-to-air launch route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

385. Expert 385 — Vaulting Gauntlet (low-angle approach)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ceiling Run
• Execution: Use the vaulting gauntlet route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

386. Expert 386 — Air Dash Weave (wide wall transfer)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Directional Burst
• Execution: Use the air dash weave route with wide wall transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

387. Expert 387 — Grapple-Wall Transfer (airborne entry)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Wall Rebound
• Execution: Use the grapple-wall transfer route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

388. Expert 388 — Reverse Gravity Drop (reverse-direction exit)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash
• Execution: Use the reverse gravity drop route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

389. Expert 389 — Triple Wall Rebound (consecutive surface contacts)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Gravity Switch
• Execution: Use the triple wall rebound route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

390. Expert 390 — Slide-Ceiling Break (low-angle approach)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Slide
• Execution: Use the slide-ceiling break route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

391. Expert 391 — Grapple Slingshot (wide wall transfer)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release
• Execution: Use the grapple slingshot route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

392. Expert 392 — Ledge-to-Ledge Vault (airborne entry)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Air Dash
• Execution: Use the ledge-to-ledge vault route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

393. Expert 393 — Momentum Redirect (reverse-direction exit)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Landing Cancel
• Execution: Use the momentum redirect route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

394. Expert 394 — Vertical Shaft Climb (consecutive surface contacts)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Fast-Fall
• Execution: Use the vertical shaft climb route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

395. Expert 395 — Low-Profile Launch (low-angle approach)

• Sequence: Run → Slide → Vault → Jump → Dash → Grapple Release
• Execution: Use the low-profile launch route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

396. Expert 396 — Airborne Grapple Chain (wide wall transfer)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Double Jump
• Execution: Use the airborne grapple chain route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

397. Expert 397 — Diagonal Wall Sprint (airborne entry)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Wall Run
• Execution: Use the diagonal wall sprint route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

398. Expert 398 — Falling-Speed Catch (reverse-direction exit)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Opposite Wall Transfer
• Execution: Use the falling-speed catch route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

399. Expert 399 — Gravity Pinball (consecutive surface contacts)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Ledge Grab
• Execution: Use the gravity pinball route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

400. Expert 400 — Ramp Rebound Chain (low-angle approach)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Grapple Reattach
• Execution: Use the ramp rebound chain route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

401. Expert 401 — Wall-to-Wall Relay (diagonal exit)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Dash
• Execution: Use the wall-to-wall relay route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

402. Expert 402 — Grapple Pendulum (delayed release)

• Sequence: Jump → Grapple → Swing → Release → Gravity Switch
• Execution: Use the grapple pendulum route with delayed release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

403. Expert 403 — Gravity Ceiling Transfer (perfect-window timing)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Slide
• Execution: Use the gravity ceiling transfer route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

404. Expert 404 — Ramp-to-Air Launch (long grapple swing)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Release
• Execution: Use the ramp-to-air launch route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

405. Expert 405 — Vaulting Gauntlet (downhill entry)

• Sequence: Downhill entry → Run → Vault → Vault → Wall Run → Dash
→ Air Dash
• Execution: Use the vaulting gauntlet route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

406. Expert 406 — Air Dash Weave (diagonal exit)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Landing Cancel
• Execution: Use the air dash weave route with diagonal exit. Plan
the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

407. Expert 407 — Grapple-Wall Transfer (delayed release)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Fast-Fall
• Execution: Use the grapple-wall transfer route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

408. Expert 408 — Reverse Gravity Drop (perfect-window timing)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Grapple Release
• Execution: Use the reverse gravity drop route with
perfect-window timing. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

409. Expert 409 — Triple Wall Rebound (long grapple swing)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Double Jump
• Execution: Use the triple wall rebound route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

410. Expert 410 — Slide-Ceiling Break (downhill entry)

• Sequence: Downhill entry → Run → Slide → Ramp → Gravity Switch →
Ceiling Run → Wall Run
• Execution: Use the slide-ceiling break route with downhill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

411. Expert 411 — Grapple Slingshot (diagonal exit)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Opposite Wall Transfer
• Execution: Use the grapple slingshot route with diagonal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

412. Expert 412 — Ledge-to-Ledge Vault (delayed release)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Ledge
Grab
• Execution: Use the ledge-to-ledge vault route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

413. Expert 413 — Momentum Redirect (perfect-window timing)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Grapple Reattach
• Execution: Use the momentum redirect route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

414. Expert 414 — Vertical Shaft Climb (long grapple swing)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Momentum Redirect
• Execution: Use the vertical shaft climb route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

415. Expert 415 — Low-Profile Launch (downhill entry)

• Sequence: Downhill entry → Run → Slide → Vault → Jump → Dash →
Wall Jump
• Execution: Use the low-profile launch route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

416. Expert 416 — Airborne Grapple Chain (diagonal exit)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Vault
• Execution: Use the airborne grapple chain route with diagonal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

417. Expert 417 — Diagonal Wall Sprint (delayed release)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ramp Launch
• Execution: Use the diagonal wall sprint route with delayed
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

418. Expert 418 — Falling-Speed Catch (perfect-window timing)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Ceiling Run
• Execution: Use the falling-speed catch route with perfect-window
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

419. Expert 419 — Gravity Pinball (long grapple swing)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Directional Burst
• Execution: Use the gravity pinball route with long grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

420. Expert 420 — Ramp Rebound Chain (downhill entry)

• Sequence: Downhill entry → Slide → Ramp → Jump → Wall Impact →
Wall Jump → Dash → Wall Rebound
• Execution: Use the ramp rebound chain route with downhill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

421. Expert 421 — Wall-to-Wall Relay (tight landing window)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Grapple Release
• Execution: Use the wall-to-wall relay route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

422. Expert 422 — Grapple Pendulum (early input timing)

• Sequence: Jump → Grapple → Swing → Release → Double Jump
• Execution: Use the grapple pendulum route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

423. Expert 423 — Gravity Ceiling Transfer (near-wall transfer)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Wall Run
• Execution: Use the gravity ceiling transfer route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

424. Expert 424 — Ramp-to-Air Launch (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Run → Slide → Ramp → Jump →
Double Jump → Opposite Wall Transfer
• Execution: Use the ramp-to-air launch route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

425. Expert 425 — Vaulting Gauntlet (horizontal exit)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Ledge Grab
• Execution: Use the vaulting gauntlet route with horizontal exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

426. Expert 426 — Air Dash Weave (tight landing window)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Grapple Reattach
• Execution: Use the air dash weave route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

427. Expert 427 — Grapple-Wall Transfer (early input timing)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Momentum Redirect
• Execution: Use the grapple-wall transfer route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

428. Expert 428 — Reverse Gravity Drop (near-wall transfer)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Wall Jump
• Execution: Use the reverse gravity drop route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

429. Expert 429 — Triple Wall Rebound (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Wall Run → Wall Jump →
Opposite Wall → Wall Run → Wall Jump → Vault
• Execution: Use the triple wall rebound route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

430. Expert 430 — Slide-Ceiling Break (horizontal exit)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Ramp Launch
• Execution: Use the slide-ceiling break route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

431. Expert 431 — Grapple Slingshot (tight landing window)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Ceiling Run
• Execution: Use the grapple slingshot route with tight landing
window. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

432. Expert 432 — Ledge-to-Ledge Vault (early input timing)

• Sequence: Run → Vault → Edge Drop → Grapple → Release →
Directional Burst
• Execution: Use the ledge-to-ledge vault route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

433. Expert 433 — Momentum Redirect (near-wall transfer)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Wall Rebound
• Execution: Use the momentum redirect route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

434. Expert 434 — Vertical Shaft Climb (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Wall Jump → Wall Run →
Gravity Switch → Ceiling Run → Double Jump → Dash
• Execution: Use the vertical shaft climb route with
edge-of-platform entry. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

435. Expert 435 — Low-Profile Launch (horizontal exit)

• Sequence: Run → Slide → Vault → Jump → Dash → Gravity Switch
• Execution: Use the low-profile launch route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

436. Expert 436 — Airborne Grapple Chain (tight landing window)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Slide
• Execution: Use the airborne grapple chain route with tight
landing window. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

437. Expert 437 — Diagonal Wall Sprint (early input timing)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Release
• Execution: Use the diagonal wall sprint route with early input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

438. Expert 438 — Falling-Speed Catch (near-wall transfer)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Air Dash
• Execution: Use the falling-speed catch route with near-wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

439. Expert 439 — Gravity Pinball (edge-of-platform entry)

• Sequence: Edge-of-platform entry → Gravity Switch → Wall Run →
Gravity Switch → Ceiling Run → Wall Jump → Landing Cancel
• Execution: Use the gravity pinball route with edge-of-platform
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

440. Expert 440 — Ramp Rebound Chain (horizontal exit)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Fast-Fall
• Execution: Use the ramp rebound chain route with horizontal
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

441. Expert 441 — Wall-to-Wall Relay (high-angle approach)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
• Execution: Use the wall-to-wall relay route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

442. Expert 442 — Grapple Pendulum (ceiling transfer)

• Sequence: Jump → Grapple → Swing → Release → Vault
• Execution: Use the grapple pendulum route with ceiling transfer.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

443. Expert 443 — Gravity Ceiling Transfer (grounded entry)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Ramp Launch
• Execution: Use the gravity ceiling transfer route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

444. Expert 444 — Ramp-to-Air Launch (buffered input chain)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ceiling Run
• Execution: Use the ramp-to-air launch route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

445. Expert 445 — Vaulting Gauntlet (mid-air direction correction)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Directional
Burst
• Execution: Use the vaulting gauntlet route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

446. Expert 446 — Air Dash Weave (high-angle approach)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Wall Rebound
• Execution: Use the air dash weave route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

447. Expert 447 — Grapple-Wall Transfer (ceiling transfer)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Dash
• Execution: Use the grapple-wall transfer route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

448. Expert 448 — Reverse Gravity Drop (grounded entry)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash
• Execution: Use the reverse gravity drop route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

449. Expert 449 — Triple Wall Rebound (buffered input chain)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Slide
• Execution: Use the triple wall rebound route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

450. Expert 450 — Slide-Ceiling Break (mid-air direction correction)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Release
• Execution: Use the slide-ceiling break route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

451. Expert 451 — Grapple Slingshot (high-angle approach)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release → Air
Dash
• Execution: Use the grapple slingshot route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

452. Expert 452 — Ledge-to-Ledge Vault (ceiling transfer)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Landing
Cancel
• Execution: Use the ledge-to-ledge vault route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

453. Expert 453 — Momentum Redirect (grounded entry)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Fast-Fall
• Execution: Use the momentum redirect route with grounded entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

454. Expert 454 — Vertical Shaft Climb (buffered input chain)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Grapple Release
• Execution: Use the vertical shaft climb route with buffered
input chain. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

455. Expert 455 — Low-Profile Launch (mid-air direction correction)

• Sequence: Run → Slide → Vault → Jump → Dash → Double Jump
• Execution: Use the low-profile launch route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

456. Expert 456 — Airborne Grapple Chain (high-angle approach)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release → Wall Run
• Execution: Use the airborne grapple chain route with high-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

457. Expert 457 — Diagonal Wall Sprint (ceiling transfer)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Opposite Wall Transfer
• Execution: Use the diagonal wall sprint route with ceiling
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

458. Expert 458 — Falling-Speed Catch (grounded entry)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Ledge Grab
• Execution: Use the falling-speed catch route with grounded
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

459. Expert 459 — Gravity Pinball (buffered input chain)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Grapple Reattach
• Execution: Use the gravity pinball route with buffered input
chain. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

460. Expert 460 — Ramp Rebound Chain (mid-air direction correction)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Momentum Redirect
• Execution: Use the ramp rebound chain route with mid-air
direction correction. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

461. Expert 461 — Wall-to-Wall Relay (uphill entry)

• Sequence: Uphill entry → Run → Wall Run → Wall Jump → Opposite
Wall → Wall Jump → Gravity Switch
• Execution: Use the wall-to-wall relay route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

462. Expert 462 — Grapple Pendulum (vertical exit)

• Sequence: Jump → Grapple → Swing → Release → Slide
• Execution: Use the grapple pendulum route with vertical exit.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

463. Expert 463 — Gravity Ceiling Transfer (instant release)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Release
• Execution: Use the gravity ceiling transfer route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

464. Expert 464 — Ramp-to-Air Launch (late input timing)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Air Dash
• Execution: Use the ramp-to-air launch route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

465. Expert 465 — Vaulting Gauntlet (short grapple swing)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Landing Cancel
• Execution: Use the vaulting gauntlet route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

466. Expert 466 — Air Dash Weave (uphill entry)

• Sequence: Uphill entry → Jump → Double Jump → Dash → Direction
Change → Dash → Fast-Fall
• Execution: Use the air dash weave route with uphill entry. Plan
the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

467. Expert 467 — Grapple-Wall Transfer (vertical exit)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump → Grapple Release
• Execution: Use the grapple-wall transfer route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

468. Expert 468 — Reverse Gravity Drop (instant release)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Double Jump
• Execution: Use the reverse gravity drop route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

469. Expert 469 — Triple Wall Rebound (late input timing)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump
• Execution: Use the triple wall rebound route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

470. Expert 470 — Slide-Ceiling Break (short grapple swing)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run →
Opposite Wall Transfer
• Execution: Use the slide-ceiling break route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

471. Expert 471 — Grapple Slingshot (uphill entry)

• Sequence: Uphill entry → Run → Jump → Grapple → Swing → Dash →
Release → Ledge Grab
• Execution: Use the grapple slingshot route with uphill entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

472. Expert 472 — Ledge-to-Ledge Vault (vertical exit)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Grapple
Reattach
• Execution: Use the ledge-to-ledge vault route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

473. Expert 473 — Momentum Redirect (instant release)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
→ Momentum Redirect
• Execution: Use the momentum redirect route with instant release.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

474. Expert 474 — Vertical Shaft Climb (late input timing)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Wall Jump
• Execution: Use the vertical shaft climb route with late input
timing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

475. Expert 475 — Low-Profile Launch (short grapple swing)

• Sequence: Run → Slide → Vault → Jump → Dash → Vault
• Execution: Use the low-profile launch route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

476. Expert 476 — Airborne Grapple Chain (uphill entry)

• Sequence: Uphill entry → Jump → Double Jump → Grapple → Release
→ Grapple → Release → Ramp Launch
• Execution: Use the airborne grapple chain route with uphill
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

477. Expert 477 — Diagonal Wall Sprint (vertical exit)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Ceiling Run
• Execution: Use the diagonal wall sprint route with vertical
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

478. Expert 478 — Falling-Speed Catch (instant release)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Directional Burst
• Execution: Use the falling-speed catch route with instant
release. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

479. Expert 479 — Gravity Pinball (late input timing)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Wall Rebound
• Execution: Use the gravity pinball route with late input timing.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

480. Expert 480 — Ramp Rebound Chain (short grapple swing)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash
• Execution: Use the ramp rebound chain route with short grapple
swing. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

481. Expert 481 — Wall-to-Wall Relay (reverse-direction exit)

• Sequence: Run → Wall Run → Wall Jump → Opposite Wall → Wall Jump
→ Double Jump
• Execution: Use the wall-to-wall relay route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

482. Expert 482 — Grapple Pendulum (consecutive surface contacts)

• Sequence: Jump → Grapple → Swing → Release → Wall Run
• Execution: Use the grapple pendulum route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

483. Expert 483 — Gravity Ceiling Transfer (low-angle approach)

• Sequence: Run → Jump → Gravity Switch → Ceiling Run → Wall Jump
→ Opposite Wall Transfer
• Execution: Use the gravity ceiling transfer route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

484. Expert 484 — Ramp-to-Air Launch (wide wall transfer)

• Sequence: Run → Slide → Ramp → Jump → Double Jump → Ledge Grab
• Execution: Use the ramp-to-air launch route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

485. Expert 485 — Vaulting Gauntlet (airborne entry)

• Sequence: Run → Vault → Vault → Wall Run → Dash → Grapple
Reattach
• Execution: Use the vaulting gauntlet route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

486. Expert 486 — Air Dash Weave (reverse-direction exit)

• Sequence: Jump → Double Jump → Dash → Direction Change → Dash →
Momentum Redirect
• Execution: Use the air dash weave route with reverse-direction
exit. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

487. Expert 487 — Grapple-Wall Transfer (consecutive surface contacts)

• Sequence: Jump → Grapple → Swing → Release → Wall Run → Wall
Jump
• Execution: Use the grapple-wall transfer route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

488. Expert 488 — Reverse Gravity Drop (low-angle approach)

• Sequence: Run → Edge Drop → Gravity Switch → Fall → Gravity
Switch → Dash → Vault
• Execution: Use the reverse gravity drop route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

489. Expert 489 — Triple Wall Rebound (wide wall transfer)

• Sequence: Wall Run → Wall Jump → Opposite Wall → Wall Run → Wall
Jump → Ramp Launch
• Execution: Use the triple wall rebound route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

490. Expert 490 — Slide-Ceiling Break (airborne entry)

• Sequence: Run → Slide → Ramp → Gravity Switch → Ceiling Run
• Execution: Use the slide-ceiling break route with airborne
entry. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

491. Expert 491 — Grapple Slingshot (reverse-direction exit)

• Sequence: Run → Jump → Grapple → Swing → Dash → Release →
Directional Burst
• Execution: Use the grapple slingshot route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

492. Expert 492 — Ledge-to-Ledge Vault (consecutive surface contacts)

• Sequence: Run → Vault → Edge Drop → Grapple → Release → Wall
Rebound
• Execution: Use the ledge-to-ledge vault route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

493. Expert 493 — Momentum Redirect (low-angle approach)

• Sequence: Dash → Wall Impact → Wall Jump → Gravity Switch → Dash
• Execution: Use the momentum redirect route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

494. Expert 494 — Vertical Shaft Climb (wide wall transfer)

• Sequence: Wall Jump → Wall Run → Gravity Switch → Ceiling Run →
Double Jump → Gravity Switch
• Execution: Use the vertical shaft climb route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

495. Expert 495 — Low-Profile Launch (airborne entry)

• Sequence: Run → Slide → Vault → Jump → Dash → Slide
• Execution: Use the low-profile launch route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it.

496. Expert 496 — Airborne Grapple Chain (reverse-direction exit)

• Sequence: Jump → Double Jump → Grapple → Release → Grapple →
Release
• Execution: Use the airborne grapple chain route with
reverse-direction exit. Plan the next surface before committing,
preserve velocity through transitions, and only expect a speed gain
when the level geometry and exit direction support it.

497. Expert 497 — Diagonal Wall Sprint (consecutive surface contacts)

• Sequence: Run → Wall Run → Wall Jump → Dash → Diagonal Exit →
Air Dash
• Execution: Use the diagonal wall sprint route with consecutive
surface contacts. Plan the next surface before committing, preserve
velocity through transitions, and only expect a speed gain when the
level geometry and exit direction support it.

498. Expert 498 — Falling-Speed Catch (low-angle approach)

• Sequence: Edge Drop → Fall → Grapple → Swing → Release → Dash →
Landing Cancel
• Execution: Use the falling-speed catch route with low-angle
approach. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

499. Expert 499 — Gravity Pinball (wide wall transfer)

• Sequence: Gravity Switch → Wall Run → Gravity Switch → Ceiling
Run → Wall Jump → Fast-Fall
• Execution: Use the gravity pinball route with wide wall
transfer. Plan the next surface before committing, preserve velocity
through transitions, and only expect a speed gain when the level
geometry and exit direction support it.

500. Expert 500 — Ramp Rebound Chain (airborne entry)

• Sequence: Slide → Ramp → Jump → Wall Impact → Wall Jump → Dash →
Grapple Release
• Execution: Use the ramp rebound chain route with airborne entry.
Plan the next surface before committing, preserve velocity through
transitions, and only expect a speed gain when the level geometry
and exit direction support it. ## Suggested combo scoring

Combo Score = Base Difficulty + Timing Bonus + Speed-Gain Bonus + Route Bonus + Landing Bonus

• Timing bonus: closeness to ideal timing windows.
• Speed-gain bonus: change in total speed from combo start to
finish.
• Route bonus: difficulty of surfaces and transitions used.
• Landing bonus: safe landing or continuation into another valid
combo.
• Clean execution: subtract points for missed inputs, invalid
transitions, or collisions that break the chain.

Combo discovery and records

For each discovered combo, store: - Combo name and tier - Required
sequence and environmental requirements - Best execution time - Highest
recorded speed - Number of successful executions - Clean-execution score

Suggested achievement: 25,000 UNITS/SECOND — LIMIT BROKEN

────────

Design note: The higher-tier entries are structured route variants, not
guaranteed speed exploits. Test each against actual level geometry and
tune timing windows, cooldowns, and impulses before using them as
balanced challenges.
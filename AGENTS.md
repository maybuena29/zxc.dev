# zxc.dev

## 1. Project Identity

**Project Name:** zxc.dev  
**Project Type:** Immersive 3D Developer Portfolio  
**Concept:** Interactive Virtual Developer Workspace  
**Deployment Platform:** Netlify

zxc.dev is a personal developer portfolio presented as an immersive, interactive 3D workspace.

The experience should allow visitors to enter a virtual developer room, explore its environment, interact with objects, and discover the developer's actual portfolio information, projects, skills, experience, and contact details.

The project takes inspiration from:

- https://virtual-expo.vercel.app/
- https://bruno-simon.com/

These websites are references for immersive interaction, 3D navigation, environmental design, and presentation quality. Do not reproduce their exact designs, assets, branding, or proprietary implementations.

The final result must have its own visual identity built around the name **zxc.dev**.

## 2. Primary Development Objectives

Always prioritize these objectives in order:

1. **Reliable 3D Foundation:** Maintain a stable, shared 3D scene, camera, navigation, interaction, and physics architecture.
2. **Portfolio Completeness:** Ensure visitors can access all relevant portfolio information and projects.
3. **Performance:** Maintain smooth rendering, efficient resource usage, and responsive interactions.
4. **Mobile Responsiveness:** Every feature must work properly on mobile and desktop.
5. **Visual Quality:** Create a detailed, polished, immersive, and memorable developer workspace.

Do not sacrifice functionality, performance, or mobile usability for decorative effects.

A beautiful environment that runs smoothly and provides access to every project is more valuable than an impressive environment that struggles on mobile devices.

## 3. Mandatory Project Inspection

Before making changes to the project:

- Inspect the existing repository structure.
- Read and understand the existing application architecture.
- Inspect the entire `data/` directory recursively, including its subdirectories.
- Identify the available data formats and portfolio assets.
- Understand how existing files should be used in the portfolio.
- Review existing dependencies and configuration.
- Identify existing reusable components and utilities.
- Understand the current build and deployment configuration.

The `data/` folder is the source of truth for portfolio content.

Never invent:
- Projects.
- Employment history.
- Technical skills.
- Certifications.
- Achievements.
- Personal details.
- Project statistics.
- External links.

Use only information supported by the actual project data.

Do not expose sensitive information or private files in the public portfolio.

Preserve original portfolio data and assets. Do not unnecessarily rename, move, modify, or delete them.

## 4. Technology and Architecture

Inspect the existing stack before selecting or installing technologies.

Use existing dependencies and conventions wherever practical.

For the 3D environment, evaluate:

- Three.js for 3D rendering.
- React Three Fiber if the project uses React.
- Drei for reusable React Three Fiber utilities, if applicable.
- Rapier for physics and collision detection where appropriate.

Do not introduce these libraries blindly. Select the architecture that best fits the existing project.

Maintain clear separation between:

1. 3D scene and environment.
2. Camera and navigation.
3. Player movement and controls.
4. Physics and collision management.
5. Interactive objects.
6. Portfolio data.
7. Information panels and UI.
8. Responsive and touch controls.
9. Asset loading and performance management.

Avoid massive components that combine unrelated responsibilities.

Keep the architecture modular, maintainable, and understandable.

## 5. Shared 3D Scene Architecture

Maintain one coherent 3D environment with a consistent coordinate system.

Use a shared architecture for:

- Scene management.
- Camera management.
- Player movement.
- Object interaction.
- Raycasting and selection.
- Physics simulation.
- Collision detection.
- Interactive object states.
- Portfolio information display.
- Scene transitions and navigation.

Interactive objects should follow consistent conventions.

Do not create separate, duplicated interaction systems for individual objects.

Use reusable components and centralized interaction handling where appropriate.

Ensure that scene state, physics state, and interface state remain properly coordinated.

Avoid unnecessary scene reconstruction or React re-rendering during animation loops.

## 6. Physics and Collision Rules

Use physics only where it improves immersion or interaction.

Rapier or an equivalent lightweight physics engine may be used when compatible with the existing architecture.

Expected physics behavior may include:

- Player collisions with walls, furniture, and other solid objects.
- Gravity where appropriate.
- Object pickup and repositioning.
- Object rotation and dropping.
- Natural collision response.
- Workspace boundaries.
- Physical interactions with selected environmental objects.

Implementation guidelines:

- Use static rigid bodies for permanent room structures.
- Use dynamic rigid bodies for objects that genuinely need physical movement.
- Use kinematic bodies for controlled movement when appropriate.
- Prefer simplified colliders over expensive mesh colliders.
- Avoid unnecessary physics bodies.
- Prevent tunneling, jitter, unstable stacking, and objects becoming stuck.
- Use an appropriate physics timestep.
- Synchronize physics and rendering correctly.
- Properly dispose of physics resources.

Do not apply physics to every decorative object.

Provide simplified interactions when necessary for lower-performance devices.

Portfolio information must remain accessible even if advanced physics is unavailable or disabled.

## 7. Performance and Rendering

Performance is a core requirement.

Always consider:

- Geometry complexity and polygon count.
- Draw-call reduction.
- Reusable geometry and materials.
- Texture compression and texture resolution.
- Efficient lighting and shadow configuration.
- Frustum culling.
- Object visibility management.
- Lazy loading of nonessential assets.
- Efficient raycasting.
- Efficient physics calculations.
- Device pixel ratio.
- Adaptive rendering quality.
- Resource cleanup.
- WebGL context and initialization failures.
- Memory consumption.
- Unnecessary animation loops and event listeners.

Avoid expensive effects that provide little visual benefit.

Do not render unnecessary objects or execute unnecessary calculations.

Use adaptive quality settings where appropriate, especially for mobile devices.

Provide a graceful fallback if WebGL or the required 3D features are unavailable.

A non-3D fallback must still allow visitors to access portfolio information.

Prioritize stable frame rates and smooth interactions over excessive visual effects.

## 8. Mobile-First Responsiveness

Mobile responsiveness must be considered during every implementation, not postponed until the end.

Support:

- Minimum viewport width of 320px.
- Android and iOS phones.
- Tablets in portrait and landscape.
- Desktop and laptop displays.
- Large desktop and 4K displays.

Every feature must be checked for mobile usability.

Requirements:

- No unintended horizontal overflow.
- No clipped text or controls.
- Proper safe-area handling.
- Readable typography.
- Touch-friendly targets.
- Responsive information panels.
- Proper scrolling for long content.
- Controls must not obstruct important content.
- Camera and scene composition must adapt to smaller screens.
- Landscape and portrait layouts must remain usable.

### Mobile interaction

Provide appropriate touch controls, such as:

- Virtual joystick or drag-based movement.
- Touch-and-drag camera controls.
- Tap-to-interact behavior.
- Contextual interaction buttons.
- Accessible navigation shortcuts.

If free movement is not practical on smaller devices, provide selectable locations, hotspots, or guided navigation.

Do not simply scale down desktop controls.

**Every new component, interaction, modal, panel, and visual modification must be evaluated at mobile screen sizes before completion.**

## 9. Interactive Environment

The virtual developer workspace should contain meaningful interactive objects.

Examples include:

- Main computer monitor for the introduction.
- Project monitors for project showcases.
- Bookshelves for technical skills and technologies.
- Wall displays for experience and achievements.
- Framed documents for certifications.
- Personal devices for about information.
- Contact displays for social and contact information.

These are examples. Base the final room layout on the actual portfolio data.

Interaction requirements:

- Clear hover, focus, and selection feedback.
- Consistent interaction behavior.
- Smooth transitions.
- Contextual interaction hints.
- Easy-to-close information panels.
- Keyboard and touch support.
- No accidental interactions while navigating.
- Convenient navigation between important areas.

Do not make interactive objects difficult to discover.

## 10. Portfolio Data and Content

Keep portfolio content separate from the 3D scene implementation.

Use centralized, maintainable data structures where appropriate.

Potential portfolio sections include:

- About Me.
- Projects.
- Technical Skills.
- Technologies and Tools.
- Work Experience.
- Education.
- Certifications.
- Achievements.
- Contact and Social Links.

Only include categories supported by the actual data.

Project details should present relevant available information, such as:

- Project name.
- Description.
- Screenshots.
- Technologies.
- Features.
- Role and contributions.
- Technical details.
- Live demo.
- Source code.

Use readable HTML interfaces or overlays for detailed content instead of forcing everything into 3D objects.

Preserve the original quality of portfolio images and assets when preparing them for display.

Do not duplicate content unnecessarily.

## 11. UI and Visual Design

Maintain a cohesive visual identity for zxc.dev.

The environment should feel like a real, carefully designed developer workspace.

Prioritize:

- Consistent color palette.
- Proper proportions and spatial composition.
- Quality materials.
- Natural-looking lighting.
- Appropriate shadows and reflections.
- Clear typography.
- Subtle environmental animation.
- Polished information panels.
- Smooth transitions.
- Consistent interaction feedback.

Avoid clutter and excessive visual effects.

The 3D environment should be visually impressive while keeping portfolio information easy to understand.

Do not let the environment interfere with reading, navigation, or accessing projects.

## 12. Accessibility

Maintain basic accessibility throughout development.

- Support keyboard navigation for important controls.
- Provide visible focus states.
- Use sufficient text contrast.
- Include accessible labels.
- Respect reduced-motion preferences.
- Avoid relying exclusively on color to indicate interactions.
- Ensure panels can be opened and closed easily.
- Keep important portfolio information accessible without requiring precise 3D interactions.

## 13. Netlify Deployment Requirements

The project must remain compatible with Netlify.

Inspect the existing framework and build configuration before changing deployment settings.

For Vite projects, the expected configuration is generally:

- Build command: `npm run build`
- Publish directory: `dist`
- Base directory: Repository root, unless the project structure requires otherwise.

Check the following where applicable:

- `package.json`
- Vite configuration.
- `netlify.toml`.
- `public/_redirects`.
- Asset paths.
- Environment variable requirements.
- SPA routing.
- Production build output.
- Security headers.
- WebGL and asset-loading behavior in production.

Configure SPA fallback routing when the application uses client-side routing.

Ensure that production assets load correctly from Netlify.

Do not expose secrets or private configuration in client-side code.

Do not add unnecessary backend services.

Do not deploy or publish without explicit authorization.

## 14. Coding and Change Management Rules

Follow these rules for every task:

1. Inspect relevant existing files before modifying them.
2. Understand the existing implementation before replacing anything.
3. Prepare a concise implementation plan before making substantial changes.
4. Ask questions if an important requirement is unclear.
5. Implement only what the task requires.
6. Reuse existing components, utilities, and patterns when appropriate.
7. Avoid unnecessary dependencies and overengineering.
8. Keep changes focused and maintainable.
9. Preserve existing functionality unless the task explicitly requires changing it.
10. Do not modify unrelated modules or files.
11. Do not create unnecessary temporary files or test artifacts.
12. Do not delete original assets or portfolio data.
13. Do not modify sensitive environment or credential files.
14. Do not claim something was tested if it was not actually tested.

When modifying existing code, follow the project's established coding style while maintaining correct engineering practices.

## 15. Git, Branch, and Pull Request Workflow

Direct repository access is permitted under the following safeguards:

- Feature branches may be created from the active development base when needed for a task.
- Always ask the user for confirmation before committing and pushing changes, unless explicitly authorized in the current request.
- Creating a Pull Request targeting `main` with a short, accurate, and concise description of all changes made is permitted when authorized.
- Never merge into `main` without explicit user approval; the developer merges PRs manually.
- Do not reset, revert, amend published commits, force-push, or discard working-tree changes destructively.

## 16. Testing and Verification

After implementing a feature, verify its actual behavior.

Depending on the change, test:

- Production build.
- Desktop navigation.
- Keyboard controls.
- Mobile touch controls.
- Responsive layouts.
- Interactive objects.
- Camera behavior.
- Physics and collisions.
- Object manipulation.
- Portfolio data rendering.
- Image and asset loading.
- Modal and panel behavior.
- Browser console errors.
- Memory and resource cleanup.
- Netlify production compatibility.

Test on different viewport sizes, particularly 320px mobile widths.

Fix discovered issues rather than merely documenting them.

Do not introduce test files or dependencies unnecessarily.

Report any testing that could not be performed and explain why.

## 17. Working Procedure

For substantial tasks, follow this process:

### Step 1 — Understand
Inspect the relevant code, architecture, and available data.

### Step 2 — Plan
Present a concise plan describing the intended changes, affected files, and any important technical decisions.

### Step 3 — Implement
Make only the necessary changes within the approved scope.

### Step 4 — Verify
Run appropriate checks and inspect the actual behavior.

### Step 5 — Report
Summarize:

- What was implemented.
- Which files were changed.
- Important implementation decisions.
- Tests and checks performed.
- Remaining issues or limitations.

Do not claim completion when important requirements remain unimplemented.

---

## 18. Final Development Principle

Always remember the central objective:

**zxc.dev is an interactive developer portfolio presented as a virtual workspace, not simply a 3D graphics experiment.**

The 3D environment should make exploring the portfolio memorable, while the underlying architecture ensures that it remains smooth, accessible, responsive, and maintainable.

Prioritize a reliable shared 3D scene and interaction system before decorative effects.

Every project, skill, and relevant portfolio detail should be discoverable.

Every feature must consider mobile usability.

Physics should enhance immersion without compromising performance.

The final experience should be visually distinctive, technically sound, and ready for deployment on Netlify.
# Design System

Status: Draft | Owner: TODO | Last reviewed: TODO

Use this document for shared visual rules, design tokens, and reusable components. Keep user journeys, navigation, and screen-specific behavior in the [UX guide](ui-ux.md). Only adopted rules apply to implementation. Names and values marked as examples are illustrative.

## 1. Design philosophy

TODO: Describe how the product should feel to the people in the [project brief](../PROJECT_BRIEF.md). What should they be able to recognize at a glance?

## 2. Brand identity

- Personality: TODO (choose three attributes and describe how each affects the interface).
- Logo and imagery: TODO (approved assets, minimum size, clear space, and restrictions).
- Voice: TODO (preferred tone for labels, feedback, and errors).

## 3. Design principles

TODO: Choose three to five principles. For each, explain which design decision it resolves and how to check it.

| Principle | Design decision | How to verify |
| --- | --- | --- |
| Example: Make readings easy to compare | Align values and keep units visible | Compare two readings at the narrowest supported width |
| TODO | TODO | TODO |

## 4. Foundations

### Color palette and semantic colors

TODO: Name the base color scales and their source. Map colors to roles rather than individual screens. Record theme-specific values in section 9.

| Role | Intended use | Required pairing or additional cue |
| --- | --- | --- |
| Surface and text | TODO | TODO: supported foreground and background pairs |
| Primary action | TODO | TODO: label, icon, and focus indicator |
| Success, warning, error | TODO | TODO: text or symbol for each status |
| Data series | TODO | TODO: labels, markers, or line patterns |

### Typography

TODO: Specify font families, fallbacks, supported languages, and numeric alignment.

| Style | Size / line height | Weight | Usage |
| --- | --- | --- | --- |
| Heading | TODO | TODO | TODO |
| Body | TODO | TODO | TODO |
| Measurement value | TODO | TODO | TODO |
| Unit or caption | TODO | TODO | TODO |

### Spacing, grid, and breakpoints

- Spacing scale: TODO (base unit, allowed steps, padding, and gaps).
- Grid: TODO (columns, gutters, margins, and maximum content width).
- Breakpoints: TODO (width ranges and how components reflow at each threshold).

### Borders, radius, and elevation

TODO: Define border widths, corner radii, shadows, and when to use each level of elevation. Include a visible focus treatment.

### Iconography and motion

- Icons: TODO (library, sizes, stroke weight, and when a visible label is required).
- Motion: TODO (purpose, duration, easing, and reduced-motion alternative).

## 5. Design tokens

TODO: Link to the authoritative token source and document naming, units, and how changes reach the application. If values live in code, link to them instead of copying them here.

Example token chain, from a base value to a specific use:

| Layer | Example name | Example value or reference |
| --- | --- | --- |
| Primitive | `space.4` | `16px` |
| Semantic | `spacing.control.inline` | `space.4` |
| Component | `button.padding.inline` | `spacing.control.inline` |

## 6. Components

TODO: List the components the product needs. For each adopted component, link to its implementation and design reference. Remove unused rows.

| Component | Decisions to document | Reference |
| --- | --- | --- |
| Buttons | Action priority, sizes, icon labels, pending actions | TODO |
| Inputs | Labels, units, help text, validation, error placement | TODO |
| Cards | Content order, spacing, interactive areas | TODO |
| Navigation | Current location, collapsed layout, keyboard behavior | TODO |
| Tables | Numeric alignment, sorting, headers, narrow layouts | TODO |
| Charts | Series, axes, legend, accessible alternative | TODO |
| Dialogs | Initial focus, dismissal, focus restoration | TODO |
| Notifications | Severity, duration, dismissal, announcements | TODO |

## 7. Component states

TODO: Repeat this table for each interactive component. Mark unsupported states as not applicable.

| State | Visual change and tokens | Interaction and assistive feedback |
| --- | --- | --- |
| Default | TODO | TODO |
| Hover | TODO | TODO |
| Keyboard focus | TODO | TODO |
| Pressed or selected | TODO | TODO |
| Disabled | TODO | TODO |
| Loading | TODO | TODO |
| Invalid | TODO | TODO |

## 8. Accessibility

TODO: Specify the accessibility standard, target level, test tools, and supported assistive technologies.

- [ ] Check text, controls, and focus indicators against the chosen contrast thresholds.
- [ ] Verify keyboard operation, visible focus, accessible names, and status announcements.
- [ ] Test zoom, text resizing, long translations, and touch target sizes.
- [ ] Confirm that information remains understandable without color or animation.

## 9. Light and dark themes

TODO: Decide which themes are supported, how the default is selected, and whether user preferences persist. Remove unsupported columns.

| Semantic role | Light token | Dark token | Contrast check |
| --- | --- | --- | --- |
| Main text on page surface | TODO | TODO | TODO |
| Action label on button | TODO | TODO | TODO |
| Focus indicator on surface | TODO | TODO | TODO |

## 10. Data visualization

TODO: Define the rules for displaying blood pressure readings. Use fictional data in design examples.

- **Values and units:** How are systolic and diastolic values identified? Where do `mmHg`, pulse units, and timestamps appear?
- **Series:** Which labels, markers, and line styles distinguish readings without relying on color?
- **Axes and time:** Specify scale, tick spacing, time zone, and how to distinguish individual readings from aggregates.
- **Missing data:** How are gaps, incomplete readings, and empty periods distinguished from zero?
- **Accessible alternative:** How can users access the same values without interacting with the chart?
- **Interpretation:** If clinical ranges or alerts are in scope, reference their approved requirements. Do not derive thresholds from the color palette.

## 11. Do's and don'ts

TODO: Replace examples with reviewed guidance and add links to visual examples.

| Do | Avoid | Why |
| --- | --- | --- |
| Label each series directly or provide a keyed legend | Distinguishing series by color alone | Readers can identify each series in grayscale |
| TODO | TODO | TODO |

## 12. Design resources and Figma

- Design library and version: TODO (Figma or equivalent, if used).
- Component catalog and visual tests: TODO.
- Approved assets and usage rights: TODO.
- Review process: TODO (who approves changes and how design and code stay in sync).
# Changelog

## Unreleased

- Reuse the permission editor for host-defined actions such as viewing,
  downloading and requesting verification. The optional controlled action
  field is independent of the recipient, document groups and decision.
- Let shared recipient and scope pickers offer unselected choices in a
  native select. Selected entries appear once as removable chips.

## 1.3.1

- Pin Antifraud Data 0.3.4 for the public registry query and result contracts
  used by the controlled directory's public types.

- Add a controlled public-registry directory with address, municipality,
  postal-code, registration and optional exact-identifier fields. Hosts own
  searches and location requests. Real listings retain provenance and never
  acquire booking or enrollment capabilities from being displayed.

## 1.3.0 - 2026-11-14

- Expose Common-owned `--afcc-*` theme aliases over the existing palette for
  neutral compositions. Preserve light/dark values and the existing warning tone
  without importing another component package or duplicating its palette.

- Own controlled header and preferences renderers, accessible loading and elapsed
  status, mounted disclosure sections and shared profile-target presentation.
  Hosts supply the selected theme, density, navigation and account intentions;
  storage, browser theme observation, sessions and current-subject context remain
  outside these renderers. Keep one neutral identity glyph implementation.

- Allow hosts to omit brand artwork and retain a separate mark destination.
  Render entry artwork only when supplied, and keep a bounded decorative
  identity placeholder for protected profiles without a selected image.
  PIN rejection and required-passkey enrollment ordering remain unchanged.

## 1.2.1 - 2026-11-13

- Add a controlled phone verification form and optional sign-in panel slot. Hosts retain Firebase, OTP confirmation and account authority; rejected codes remain editable and busy states lock all actions.

- Add optional host-localized section pickers to the controlled permission editor: choose an unassigned section, add its tag with `+`, or remove it with `−`. Each group keeps its complete-selection control, preserves unknown saved values and selections in other groups, and respects disabled fields. Existing checkbox consumers remain compatible; selection emits no authorization or decision change.

## 1.2.0 - 2026-11-13

- Add a controlled progressive permission editor with host-supplied roles, purposes, recipient controls, section groups, optional expiry and nearby feedback.
- Validate multi-catalog JSON:API UI translations with mandatory English coverage, optional locale fallback and collision rejection; catalogs never confer authority.
- Add a searchable choice picker that retains off-screen selections and a pure UTC expiry helper with month/year day clamping.


## 1.1.0 - 2026-11-12

- Add controlled index-provider selection with optional inherited-provider presentation and theme-aware selected text. Hosts retain provider eligibility and override authority.
- Add localized action feedback and safe known-code resolution; unknown diagnostics use host-provided fallback copy.
- Associate rejected PIN feedback with its input, clear stale feedback on edits and contain unexpected unlock-adapter failures without opening protected content.

## 1.0.0 - 2026-10-21

- Extract domain-neutral portal entry, sign-in, biometric/PIN profile
  protection and identity-evidence screens for health, veterinary,
  qualification, controller and future marketplace consumers.
- Keep every provider, OTP, WebAuthn, session, wallet, tenant, BFF and
  authorization adapter outside the presentation package.

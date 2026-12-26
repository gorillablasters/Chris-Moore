# Private owner notes — CTF walkthrough (spoilers)

Keep this file outside the deployed web root. The challenge is intended for visitors to your own site, not for probing any other service.

The idea is to demonstrate a common developer assumption: that a visitor only has access to the paths and information shown by the interface. A subtle hero link leads to the visible CTF invitation and optional hint. The footer still offers the original conceptual clue. A comment in the HTML source directs curious visitors to robots.txt. A crawler exclusion identifies a deliberately public, unlinked observation file. The file contains an encoded value and a clue about the difference between representation and meaning. Decoding this value reveals the fictional flag in conventional flag{...} format.

To change the flag, choose a new fictional value and replace the Base64 value in site/field-notes/observation.txt. For example, Python's base64.b64encode can encode a UTF-8 string. Keep the route referenced in robots.txt and the observation file consistent. The flag is a puzzle answer only; a crawler exclusion, hidden link, and Base64 encoding are **not** security boundaries. Never store actual secrets this way.

If you publish the site as a project site beneath a URL subpath rather than an account-root site, visitors can still read the robots.txt file relative to the project URL, but crawler directives may need adjusting to reflect the actual deployment path. The puzzle is designed to work as a static public-site scavenger hunt.

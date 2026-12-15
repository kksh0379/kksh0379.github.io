# Portfolio editing and release rules

## Environments
- Repository: kksh0379/kksh0379.github.io.
- Production: portfolio/ (https://kksh0379.github.io/portfolio/).
- Test: portfolio_test/ (https://kksh0379.github.io/portfolio_test/).
- Apply user-requested edits to test first. Do not promote changes to production without a user request to do so.
- Preserve the legacy printed QR URL in kksh0379/nccf_cms/portfolio/ and its redirect to production.

## Versions and history (user requirement)
- Read versions.json and CHANGELOG.md before each edit. Current baseline is 1.0, established 2026-12-15 from commit 20335dba82902b05ff889db2b92012b8bf905faf.
- Each new batch of requested changes, validated and deployed, increases the test version by exactly 0.1: 1.0, 1.1, 1.2; after 1.9 comes 2.0. Use integer tenths or decimal-safe arithmetic.
- Update versions.json, append a dated version entry to CHANGELOG.md, and update the visible test version together with each content/design/behavior release. Record the target environment, concrete changes, and validation performed.
- A retry of the same failed deployment or fixes during the same pre-completion validation retain the batch version. Later new requests use the next version.
- Production promotion of the same tested version retains its number; record the promotion date and validation, and update the production version in versions.json.
- Do not change production files just to update a test version. Before each test release, verify the production subtree is unchanged relative to the parent commit.
- Preserve historical entries; do not overwrite old release notes or rewrite the baseline.
- Report the deployed version, environment, and test URL to the user after successful deployment.

## Content scope (user requirement)
- Prefer variations of existing page content: improve wording, hierarchy and placement before adding new narrative.
- Use the manuscript to verify and refine existing claims. Do not automatically turn it into long new case studies.
- Do not disproportionately expand 나의AAC or foreground recommendation logic design. Keep it balanced with the other existing career examples.
- The 출입·자산 관리 service case demonstrates internal system/planning experience; do not present its screens as evidence of the current information-security or privacy-protection role.
- AI section: focus on the author's requirements, role assignment and verification. Exclude unused Antigravity; keep hscope as a concise example, and distinguish planned MCP expansion from verified usage.
- Public copy must reflect a service PM's requirements, coordination and review responsibilities; avoid unnecessary developer-level implementation claims. Use the author's prevention perspective without inventing measured business results, and label social engagement separately.

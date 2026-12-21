# Strategic DDD

## 1. Domain discovery

Use collaborative discovery (event storming, domain storytelling, or
structured interviews). Collect:

- **Domain events**: facts in past tense (`OrderPlaced`, `InvoiceIssued`).
- **Commands**: what triggers an event, who issues it.
- **Actors / policies**: people, systems, and "when X then Y" rules.
- **Hot spots**: conflicts, ambiguities, high-frequency or compliance- critical points.
- **Open questions**: each with the expert who can answer it.

Output table: `Event | Triggering command | Actor | Data | Hot spot`.

## 2. Subdomains

Group related events/capabilities into problem-space areas. Classify:

| Type       | Meaning                                     | Investment                |
| ---------- | ------------------------------------------- | ------------------------- |
| Core       | Differentiator, competitive advantage       | Best people, custom model |
| Supporting | Necessary, specific but not differentiating | Custom, lean              |
| Generic    | Solved problem (auth, billing, mail)        | Buy/adopt standard        |

Output: `Subdomain | Type | Capabilities | Why this type`.

## 3. Bounded contexts

A bounded context is a boundary within which a domain model and its
ubiquitous language are consistent. Define each with: name, purpose,
ubiquitous-language terms, owner team, key aggregates, inputs/outputs.

Check: can one term mean two things in the same context? If yes, split or
rename. Does the boundary match a team that can own it (Conway)?

## 4. Context map

Draw contexts and the relationships between them. Patterns:

| Pattern                    | Use when                                             |
| -------------------------- | ---------------------------------------------------- |
| Partnership                | Two teams succeed/fail together; coordinated change  |
| Shared Kernel              | Small, jointly owned model shared by two contexts    |
| Customer/Supplier          | Downstream needs influence upstream priorities       |
| Conformist                 | Downstream accepts upstream model without influence  |
| Anticorruption Layer (ACL) | Downstream must protect its model from a foreign one |
| Open Host Service (OHS)    | Upstream exposes a stable public protocol            |
| Published Language         | Documented, shared exchange format (with OHS/ACL)    |
| Separate Ways              | No integration worth the cost                        |

Record for each edge: direction (`U`/`D`), pattern, exchanged data, and
owner. Mark ambiguous relationships as TBD.

## 5. Ubiquitous language

For each context, list terms with a one-sentence definition, synonyms to
avoid, and the code identifier if known. Terms shared across contexts with
different meanings must be listed once per context.

## 6. Validation questions

- Are core subdomains where the best modelling effort goes?
- Can each bounded context be owned by one team and changed independently?
- Is every cross-context integration an explicit, decided pattern?
- Does every hot spot have an owner or an ADR?

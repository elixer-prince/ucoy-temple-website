# 0007. Upcoming events from a Proton Calendar feed

**Date**: 2026-12-26
**Status**: In Progress
**Mode**: ENHANCEMENT
**Operation**: Ratification of the assumed decision

## Summary

This decision keeps Proton Calendar as the temple's event source. The build will turn a public calendar feed into ordinary home page HTML, so visitors do not need a live connection to the calendar provider. The current Proton plan does not allow public sharing, so real events cannot appear until sharing becomes available.

## Context

> ⚠️ Premise note: The selected Proton source cannot provide a public feed on the current plan. Keeping it means the site can publish a quiet notice, but cannot show actual events until public sharing is enabled.

The original site decision names Google Calendar and expects changes to appear when a visitor opens the page. The temple now keeps its calendar in Proton. Staff need to continue editing events in that calendar without changing repository files. Proton shares the calendar as an iCalendar feed (ICS, a standard calendar file).

The website is a static Astro site (pages built before visitors open them) with no database or server. Its offline promise means event details must be part of the generated page, and a visitor must not contact a calendar provider to read them. Build time fetching preserves that shape, but a change reaches the page only after a successful publication.

The calendar reader and weekly GitHub Actions workflow already exist. The temple confirmed that the Proton free plan still prevents public sharing, and reported that the weekly workflow is failing. The current timezone default is `America/New_York`, although the temple is in Jamaica. The build also derives its date window from the build machine's local midnight, so it can disagree with the temple's calendar date. These conditions leave real event publication and the refresh schedule unverified.

## Requirements

**User stories**:

- As a temple visitor, I want to see upcoming public events in Jamaica time so that I can plan when to attend.
- As temple staff, I want to maintain events in Proton Calendar without editing the website repository so that event updates do not depend on a content commit.

**Acceptance criteria** (the contract, each criterion is IDed and independently checkable):

- **AC-1**: When a public calendar feed is configured, the home page lists events whose start falls from the start of the current date in `America/Jamaica` up to, but not including, local midnight 90 calendar days later. Events are ordered by start time.
- **AC-2**: Recurring calendar entries produce one row per occurrence in the window. Cancelled entries and cancelled occurrences are omitted. Entries without a usable start are omitted, and an entry without a title uses `Untitled event`. All day entries preserve the date from the feed and show no time. An end is shown only when the feed provides a meaningful end.
- **AC-3**: Each event row shows its title, date and time in `America/Jamaica`, and its location when present. Its title links to the event URL only when the URL uses HTTPS. A present description is available through a browser built in expand control and is not shown until opened.
- **AC-4**: Event rows and descriptions contain only information the temple intends for public reading. The feed URL itself is not included in the generated page.
- **AC-5**: The feed is read only during a site build. The home page is static HTML and makes no calendar request in a visitor's browser, so a cached page remains readable offline.
- **AC-6**: The home page says event changes appear after the scheduled weekly Sunday publication. It does not imply that updates are live or immediate.
- **AC-7**: The weekly GitHub Actions workflow runs at 05:00 UTC each Sunday and supports a manual run. After triggering Cloudflare Pages, it polls the returned deployment ID every 15 seconds for up to 10 minutes. It succeeds only when the deployment completes successfully; a failed deployment or timeout produces a failed GitHub Actions run with its logs.
- **AC-8**: When `CALENDAR_URL` is empty, the build succeeds and the home page shows a quiet notice that the calendar is not connected.
- **AC-9**: Each feed request has a 10 second timeout and one retry for a timeout, network failure, or HTTP 5xx response. Other unsuccessful HTTP responses and invalid ICS are not retried. If a request or parsing still fails, the build succeeds and the page shows an unavailable notice rather than event rows.
- **AC-10**: A valid feed with no upcoming occurrences produces a quiet no events notice.
- **AC-11**: `CALENDAR_TIMEZONE` defaults to `America/Jamaica`. An invalid configured timezone stops the build with an actionable error rather than rendering incorrect dates.
- **AC-12**: Until Proton public sharing is available on the temple's plan, `CALENDAR_URL` remains empty and no event rows are fabricated. The page continues to show the disconnected notice.

## Options considered

### Option 1: Proton ICS at build time

Read the temple's Proton iCalendar feed while building the static site and write the event list into the home page.

**Pros**:

- Staff keep one source of truth in the calendar they already use.
- Visitors make no calendar request, and the generated list can be read offline.
- The existing Astro reader and Cloudflare Pages workflow can be improved in place.

**Cons**:

- The current Proton plan does not allow public sharing, so event rows remain unavailable until the plan changes.
- Updates wait for a successful publication, and a failed weekly workflow can leave the page behind.

### Option 2: Google Calendar embed

Restore the live embed described in spec 0001, with the visitor's browser loading the calendar.

**Pros**:

- Calendar edits appear without waiting for a site deployment.
- The original stack decision was designed around this flow.

**Cons**:

- The temple no longer uses Google Calendar as its event source.
- A visitor needs a network connection to the provider, so the list cannot meet the offline requirement and the provider sees the page visit.

### Option 3: Another public ICS feed

Move or duplicate the events to a provider that currently offers a public feed without the Proton plan limitation, then keep the build time reader.

**Pros**:

- A public feed could make the event list available without waiting for Proton sharing.
- The static output and offline behavior could remain unchanged.

**Cons**:

- Staff would need to move or duplicate calendar maintenance, creating a second source of truth or a provider migration.
- The temple would take on a new provider decision and its ongoing upkeep.

### Option 4: Events in repository content

Store each event as site content and publish it with the rest of the repository.

**Pros**:

- The site would have no external calendar dependency and could keep event rows offline.
- Content changes would be reviewed with the rest of the site.

**Cons**:

- Staff would need a repository change for every event update, contrary to the agreed editing flow.
- Events could drift from the calendar staff actually maintain.

## Decision

**Chosen option**: Option 1: Proton ICS at build time

Keep Proton Calendar as the event source, read its public ICS feed during the build, and publish a static list on the home page. This feature specific decision replaces only the event source and delivery parts of spec 0001 AC-2. The rest of spec 0001 remains in force.

**Implementation skills**: `astro-framework` (`delineas/astro-framework-agents`, `.agents/skills/astro-framework/`)

## Rationale

The temple already maintains events in Proton, and staff confirmed that they do not want event changes to require repository edits. Reading the feed during the build keeps that source of truth while preserving static HTML and the offline promise. It also avoids adding a database, server, or new runtime service.

The choice has a known limitation: the current Proton plan cannot provide the required public feed. The site must stay in its disconnected state until sharing becomes available. The weekly workflow is also reported as failing, so the decision is ratified but the feature remains in progress until that workflow is fixed and verified.

For implementation details, use local calendar day boundaries instead of adding fixed 24 hour periods, which can shift dates. Use the browser built in `details` and `summary` controls instead of a JavaScript accordion, so descriptions work with scripting off and offline. Allow HTTPS event links instead of HTTP links, which can expose visitors to changed pages. Give feed requests 10 seconds and one retry for timeouts, network failures, and server errors instead of no retry, which would turn a temporary outage into a missing list. Do not retry permanent client errors or invalid feed text, since repeating those requests cannot fix their cause.

## Feature design

**Data model sketch**:

| Entity           | Primary key                   | Fields                                                                                                                                                 | Relationship                                          |
| ---------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| Calendar source  | None, one configured instance | `CALENDAR_URL`: optional public calendar feed URL string. `CALENDAR_TIMEZONE`: recognized timezone name, default `America/Jamaica`.                    | One source has zero or more occurrences.              |
| Event occurrence | None, transient build output  | Required: `title: string`, `start: Date`, `allDay: boolean`. Optional nullable: `end: Date`, `location: string`, `description: string`, `url: string`. | Each occurrence comes from the one configured source. |

There is no database, persistent key, or stored event history. The relationship exists only while building the page.

**API surface**:

| Endpoint                    | Method                    | Key inputs                                                    | Key outputs                                                   | Auth                | Key errors                                                                |
| --------------------------- | ------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------- |
| Configured Proton ICS URL   | `GET` during build        | `CALENDAR_URL`, current build time, `CALENDAR_TIMEZONE`       | Normalized event occurrences in the 90 day window             | None, public feed   | Timeout, network or server error, unsuccessful HTTP response, invalid ICS |
| Home page `/`               | `GET` static HTML         | Build result: event occurrences or one of the defined notices | Public event rows, expandable descriptions, or a quiet notice | None                | No runtime calendar request; build fails for an invalid timezone          |
| Cloudflare Pages deployment | `POST`, then `GET` status | Project name, deployment ID returned by the trigger           | Deployment status                                             | GitHub secret token | Failed deployment, API error, or 10 minute timeout                        |

**Value sourcing**:

| Action                               | Value produced or displayed                                                    | Source                                                                                                                                                                                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Read the feed                        | Feed URL                                                                       | Existing optional `CALENDAR_URL` build configuration. It is currently unset because public sharing is unavailable.                                                                                                                                      |
| Read the feed                        | Temple timezone                                                                | Existing `CALENDAR_TIMEZONE`, defaulted to `America/Jamaica`; an invalid value fails the build.                                                                                                                                                         |
| Select occurrences                   | Current local date and 90 day window                                           | Build clock converted using `CALENDAR_TIMEZONE`; the range begins at local midnight and ends at, but excludes, local midnight 90 calendar days later.                                                                                                   |
| Normalize an occurrence              | Title, start, all day status, meaningful end, location, description, event URL | `SUMMARY`, `DTSTART`, date only status, `DTEND`, `LOCATION`, `DESCRIPTION`, and `URL` from the ICS entry. Preserve the source date for all day entries. Missing title uses the decided fallback.                                                        |
| Decide whether to list an occurrence | Cancellation and recurrence                                                    | `STATUS`, `RRULE`, and occurrence overrides in the ICS feed; cancelled entries are omitted and recurring entries are expanded.                                                                                                                          |
| Render the event list                | Order and displayed date or time                                               | Occurrence start time, ordered earliest first. Timed entries use `CALENDAR_TIMEZONE`; all day entries keep the source date and omit time.                                                                                                               |
| Explain freshness                    | Update timing                                                                  | The weekly Sunday publication schedule; changes appear after the next successful publication.                                                                                                                                                           |
| Show the current status              | Connected, unavailable, or no events notice                                    | Whether `CALENDAR_URL` is set, whether the feed can be read and parsed, and whether the resulting occurrence list is empty.                                                                                                                             |
| Refresh the page                     | Scheduled deployment request and published result                              | GitHub Actions Sunday schedule at 05:00 UTC or manual dispatch; account ID and API token from GitHub secrets, project name from a GitHub variable, deployment ID from the trigger response, and final status from the Cloudflare deployment status API. |
| Read the published page offline      | Event rows or the current notice                                               | Static home page HTML and the site's existing service worker cache; no visitor side calendar request.                                                                                                                                                   |

**Key invariants**:

- Only one configured Proton feed is used, and it contains only events approved for public reading.
- Event occurrences exist only during the build. The site stores no calendar database or history.
- The 90 day range uses local calendar dates in `America/Jamaica`, not the build machine's timezone or a fixed number of milliseconds.
- Recurring events are expanded, cancelled entries are omitted, and all day dates retain the date written in the feed without a timezone shift.
- Missing optional fields are represented as null. No end is invented from an iCalendar parser default.
- Descriptions are plain text inside the browser built in `details` and `summary` controls. Event URLs are rendered as links only when they use `https`.
- Feed failures show a notice and do not fail the site build. Invalid timezone configuration is a build error.
- The build workflow's Cloudflare API token is stored as a GitHub secret and is limited to the deployment permissions it needs.
- A GitHub Actions run is successful only after the Cloudflare deployment reaches a successful terminal status within 10 minutes.

**Security model**:

The home page is public, with no accounts, sign in, or write endpoint. The Proton share link is public by design and is used only during the build; the link itself is not emitted into page HTML. Staff must place only public event details in the shared calendar. The Cloudflare deployment token is a GitHub secret and is never part of the generated site.

**Configuration required**:

- `CALENDAR_URL`: existing optional public Proton ICS link. Leave empty until the temple's plan allows public sharing.
- `CALENDAR_TIMEZONE`: existing timezone setting, with the default changed to `America/Jamaica`.
- `CF_ACCOUNT_ID` and `CF_API_TOKEN`: existing GitHub Actions secrets used to trigger Cloudflare Pages.
- `CF_PROJECT_NAME`: existing GitHub Actions variable naming the Cloudflare Pages project.

**Critical test scenarios**:

- Happy path: a fixture feed produces sorted event rows inside the Jamaica local 90 day window, preserves an all day date, and has a description that opens on demand; the page explains its weekly freshness, verifies **AC-1**, **AC-2**, **AC-3**, and **AC-6**.
- Calendar rules: recurring entries expand, cancellations disappear, all day events show the source date without a time, and only meaningful explicit ends remain, verifies **AC-1** and **AC-2**.
- Feed failures: timeouts, network failures, and server errors retry once, then produce an unavailable notice without failing the build; missing configuration and an empty valid feed produce their separate notices, verifies **AC-8**, **AC-9**, and **AC-10**.
- Configuration failure: an invalid `CALENDAR_TIMEZONE` fails with an actionable message, verifies **AC-11**.
- Public and offline behavior: the output includes no feed URL or private event data and makes no browser side request to Proton, verifies **AC-4** and **AC-5**.
- Scheduled refresh: a manual workflow run triggers Cloudflare Pages and polls to successful completion; an API error, failed deployment, or timeout is visible as a failed GitHub Actions run. Confirm the Sunday schedule separately, verifies **AC-7**.

## Build plan

The project uses a Tracer Bullet approach. First prove one event from an ICS fixture through Jamaica date calculation into static home page HTML. Then strengthen edge handling and make the scheduled deployment reliable. No database migration is needed.

1. Complete the end to end event path with the confirmed fields, Jamaica local date window, preserved all day dates, safe links, expandable descriptions, and weekly freshness copy. Keep the output static and preserve the no feed and empty feed notices, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-5**, **AC-6**, **AC-8**, and **AC-10**.
2. Add the bounded feed request policy, reject invalid timezone configuration, and test malformed or incomplete event data. Preserve quiet notices for unavailable feeds and no events, satisfies **AC-2**, **AC-8**, **AC-9**, **AC-10**, and **AC-11**.
3. Diagnose and fix the reported weekly workflow failure. Verify the Sunday schedule, manual dispatch, Cloudflare deployment completion polling, failure status, and Jamaica time comments, satisfies **AC-7**.
4. After Proton public sharing becomes available, configure `CALENDAR_URL` and verify the site with the real public feed. Until then, keep the feed unset and the disconnected notice visible, satisfies **AC-4** and **AC-12**.

## Consequences

**Positive**:

- Proton remains the single event source staff already maintain.
- The published event list is static HTML, so visitors make no calendar request and can read a cached page offline.
- No database, server, or additional runtime dependency is introduced.

**Negative / tradeoffs**:

- The current plan prevents public feed sharing, so the site cannot show actual events yet.
- Changes may wait until the weekly deployment, and a failed workflow can leave the published page stale.
- The workflow can run for up to 10 minutes while it waits for Cloudflare to finish publishing.
- A feed outage during a build replaces the event list with an unavailable notice rather than retaining stale event rows.
- The team must monitor GitHub Actions status because no separate email alert is being added.

**Neutral**:

- The calendar model remains transient build data, with no migration or event history.
- `CALENDAR_TIMEZONE` changes from `America/New_York` to `America/Jamaica` to match the temple's location.

## Follow-up

- [ ] Enable Proton public calendar sharing through a plan that supports it, or revisit the provider decision before event rows can be published. Keep `CALENDAR_URL` empty until the link is available.
- [ ] Diagnose the reported failure in `.github/workflows/weekly-rebuild.yaml`. No failing run link or error details were provided; verify a successful manual deployment and the scheduled run before marking the feature done.

# logger Specification

## Purpose

Registra hitos esperados y anomalías absorbidas con nombres y metadata tipados, sobre un único transporte que también usan los fallos de sistema.

## Requirements

### Requirement: Event and anomaly are the only logger levels
The logger SHALL expose `event` for expected operational milestones and `anomaly` for non-ideal outcomes the application absorbs without failing. The logger MUST NOT expose an error level; system failures MUST use the system error reporter instead.

#### Scenario: Successful session creation
- **GIVEN** the server creates a session cookie
- **WHEN** the operation succeeds
- **THEN** the logger records an `event` named `auth.session.created` with the session uid in metadata

#### Scenario: Expired sign-in token
- **GIVEN** session creation fails because the token is expired
- **WHEN** the action returns an unsuccessful domain result
- **THEN** the logger records an `anomaly` named `auth.session.create_failed` and does not report a system error

### Requirement: Typed event names and metadata
Each `event` and `anomaly` name MUST be a declared literal. The metadata object MUST match the interface registered for that name. An `event` name MUST NOT be accepted by `anomaly`, and an `anomaly` name MUST NOT be accepted by `event`. Each metadata interface MUST live in its own file under the logger interfaces folder.

#### Scenario: Wrong metadata for an event
- **GIVEN** a caller invokes `event` with `auth.session.created`
- **WHEN** the metadata omits the required uid field
- **THEN** TypeScript rejects the call

#### Scenario: Name used at the wrong level
- **GIVEN** `auth.session.created` is registered only as an `event`
- **WHEN** a caller invokes `anomaly` with that name
- **THEN** TypeScript rejects the call

### Requirement: Single shared transport
Logger records and system-error reports MUST be written through one transport. Today that transport MUST write to the process console. Swapping the transport MUST NOT require call sites to change.

#### Scenario: Event write
- **GIVEN** the logger records `auth.session.created`
- **WHEN** the transport runs
- **THEN** the console receives one record with level `event` and that name

#### Scenario: System error uses the same transport
- **GIVEN** the system error reporter handles a wrapped failure
- **WHEN** it emits
- **THEN** it uses the same transport as logger records, not a separate `console.error` call in the error feature

### Requirement: Logger and system errors stay on the server
Modules marked `"use client"` MUST NOT call `event` or `anomaly`, MUST NOT import the logger report API, MUST NOT throw the system error type, and MUST NOT call the system error reporter. ESLint MUST warn when those uses appear in a client module.

#### Scenario: Server Action logs an event
- **GIVEN** a Server Action completes a successful invite redeem
- **WHEN** it records `invite.redeemed`
- **THEN** the record is accepted

#### Scenario: Client module calls the logger
- **GIVEN** a file with `"use client"`
- **WHEN** it imports or calls the logger report API
- **THEN** ESLint emits a warning

#### Scenario: Client module reports a system error
- **GIVEN** a file with `"use client"`
- **WHEN** it throws the system error type or calls the system error reporter
- **THEN** ESLint emits a warning

### Requirement: Domain catalog v1 is recorded from server actions
The live Server Actions MUST record the v1 event and anomaly names declared in the logger design. Page-level access-guard denials MUST NOT be recorded.

#### Scenario: Duplicate access request key
- **GIVEN** creating an access request hits a duplicate-key conflict
- **WHEN** the action treats it as already pending
- **THEN** the logger records `access.request.duplicate_absorbed` as an `anomaly` and does not report a system error

#### Scenario: Invite redeemed
- **GIVEN** a valid invite is consumed and a reader grant is ensured
- **WHEN** the action succeeds
- **THEN** the logger records `invite.redeemed` as an `event`

### Requirement: Session cookie reads are not logged
Reading a missing or invalid session cookie MUST NOT record an `event` or an `anomaly`.

#### Scenario: Expired session cookie on read
- **GIVEN** the session reader finds an invalid session cookie
- **WHEN** it returns null
- **THEN** neither an `event` nor an `anomaly` is recorded

# access-requests Specification

## Purpose

Permite que una persona identificada pero aún no miembro pida entrar al club, y que un admin acepte esa petición desde una bandeja.

## Requirements

### Requirement: Signed-in non-member can request access
A valid session without a membership grant MUST be able to submit an access request bound to that session uid. The request MUST store the uid and, when the session has them, email and display name.

#### Scenario: First request from a non-member
- **GIVEN** a valid session whose uid has no membership grant and no pending request
- **WHEN** the user submits an access request
- **THEN** a pending request exists for that uid

#### Scenario: Unauthenticated user cannot request
- **WHEN** an access request is submitted without a valid session
- **THEN** no request is created

### Requirement: Existing member cannot request access
If the session uid already has a membership grant, the system MUST NOT create an access request.

#### Scenario: Reader tries to request
- **GIVEN** a session whose uid already has a grant
- **WHEN** that user submits an access request
- **THEN** no new pending request is created

### Requirement: At most one pending request per uid
If a pending request already exists for the uid, a later submit MUST leave a single pending request (no duplicates).

#### Scenario: Duplicate submit
- **GIVEN** a pending request for the session uid
- **WHEN** the user submits another access request
- **THEN** there is still exactly one pending request for that uid

### Requirement: Non-member sees a denied screen with request action
When a signed-in user is not a member, the product MUST show that they have no club access and MUST offer to request access if they do not already have a pending request. If a pending request exists, the product MUST show that the request is awaiting review instead of inviting another submit.

#### Scenario: No pending request
- **GIVEN** a signed-in user with no grant and no pending request
- **WHEN** they reach club content
- **THEN** they see that they are not authorized and can request access

#### Scenario: Pending request already sent
- **GIVEN** a signed-in user with no grant and a pending request
- **WHEN** they reach club content
- **THEN** they see that a request is awaiting review and cannot submit another

### Requirement: Admin inbox lists pending requests
An admin MUST be able to open an inbox view of all pending access requests. A reader MUST NOT access that view.

#### Scenario: Admin opens the inbox
- **GIVEN** at least one pending request and an admin session
- **WHEN** the admin opens the pending-requests inbox
- **THEN** each pending request is listed with uid and the stored email or display label when present

#### Scenario: Reader is denied the inbox
- **GIVEN** a reader session
- **WHEN** they request the pending-requests inbox
- **THEN** access is denied

### Requirement: Admin can accept a pending request as reader
Accepting a pending request MUST create a `reader` grant for that uid if none exists, MUST mark the request as accepted, and MUST NOT create an `admin` grant. If the uid already has a grant, accept MUST NOT duplicate the grant and MUST still close the pending request.

#### Scenario: Accept a new uid
- **GIVEN** a pending request for a uid with no grant
- **WHEN** an admin accepts that request
- **THEN** a `reader` grant exists for that uid and the request is no longer pending

#### Scenario: Accept when grant already exists
- **GIVEN** a pending request for a uid that already has a grant
- **WHEN** an admin accepts that request
- **THEN** the pending request is closed and no second grant is created for that uid

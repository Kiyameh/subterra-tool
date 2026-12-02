# club-membership Specification

## Purpose

Define quién es miembro de este club (uid de Firebase y rol) y cómo el sistema concede o niega el acceso a datos y a vistas de administración.

## Requirements

### Requirement: Membership grant is keyed by Firebase uid
The system SHALL treat a person as a club member only when a membership grant exists for the Firebase uid of the current session. Email and display name on the grant MAY be stored for display but MUST NOT be used as the authorization key.

#### Scenario: Session uid matches a grant
- **GIVEN** a valid session whose uid has a membership grant
- **WHEN** the system checks club access for any member
- **THEN** the check succeeds and exposes the grant role

#### Scenario: Session uid has no grant
- **GIVEN** a valid session whose uid has no membership grant
- **WHEN** the system checks club access
- **THEN** the check fails as forbidden and the caller is not treated as a member

#### Scenario: No session
- **WHEN** the system checks club access without a valid session
- **THEN** the check fails as unauthenticated

### Requirement: Club roles are admin and reader
The system SHALL persist each grant with exactly one of the roles `admin` or `reader`. The role `editor` MUST NOT be accepted.

#### Scenario: Reader grant
- **GIVEN** a grant with role `reader` for the session uid
- **WHEN** the system checks access that requires any member
- **THEN** the check succeeds with role `reader`

#### Scenario: Admin grant
- **GIVEN** a grant with role `admin` for the session uid
- **WHEN** the system checks access that requires any member
- **THEN** the check succeeds with role `admin`

### Requirement: Access checks accept a requirement parameter
The system SHALL expose a single access check that takes a requirement of `member` or a club role. `member` MUST succeed for any existing grant. A role requirement MUST succeed only when the grant role equals that role. Adding a future club role MUST reuse this same check without a second entry point.

#### Scenario: Member requirement with reader
- **GIVEN** a session whose grant role is `reader`
- **WHEN** the system checks requirement `member`
- **THEN** the check succeeds

#### Scenario: Admin requirement with reader
- **GIVEN** a session whose grant role is `reader`
- **WHEN** the system checks requirement `admin`
- **THEN** the check fails as forbidden

#### Scenario: Admin requirement with admin
- **GIVEN** a session whose grant role is `admin`
- **WHEN** the system checks requirement `admin`
- **THEN** the check succeeds

### Requirement: Privileged membership operations require admin
Mutations and pages that list members, remove readers, or manage invites and access requests MUST run the access check with requirement `admin` at the operation itself, not only in the surrounding page.

#### Scenario: Reader calls a privileged mutation
- **GIVEN** a session whose grant role is `reader`
- **WHEN** that session invokes a privileged membership mutation
- **THEN** the mutation is rejected as forbidden and the data does not change

#### Scenario: Unauthenticated caller
- **WHEN** a privileged membership mutation is invoked without a session
- **THEN** the mutation is rejected as unauthenticated

### Requirement: Admin can list club members
An admin MUST be able to view every membership grant for this club, including role and the email or display label stored on the grant when present.

#### Scenario: Admin opens the member list
- **GIVEN** an admin session
- **WHEN** they open the member list
- **THEN** every grant in this club database is listed with its role

#### Scenario: Reader cannot open the member list
- **GIVEN** a reader session
- **WHEN** they request the member list view
- **THEN** access is denied

### Requirement: Admin can remove readers
An admin MUST be able to remove a `reader` grant by uid. The system MUST refuse to remove an `admin` grant from the product UI. After a reader is removed, that uid MUST fail subsequent member checks even if a Firebase session cookie remains.

#### Scenario: Admin removes a reader
- **GIVEN** an admin session and a grant with role `reader`
- **WHEN** the admin removes that reader
- **THEN** the grant no longer exists and that uid is forbidden on the next member check

#### Scenario: Admin cannot remove an admin
- **GIVEN** an admin session and a grant with role `admin`
- **WHEN** the admin attempts to remove that admin from the product
- **THEN** the grant remains unchanged

### Requirement: First admin is seeded outside the product
The system MUST NOT provide a product flow to create the first `admin` grant. An operator MUST insert that grant in this club database by hand.

#### Scenario: Empty members collection
- **GIVEN** no membership grants
- **WHEN** a user signs in
- **THEN** they are not a member and the product does not offer a way to become admin

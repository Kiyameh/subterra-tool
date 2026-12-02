# open-invites Specification

## Purpose

Permite a un admin generar un enlace de invitación abierta, copiarlo y que quien lo canjee con una sesión válida entre al club como reader.

## Requirements

### Requirement: Admin can generate an open invite
An admin MUST be able to create an unused open invitation that is not bound to an email. The product MUST show the invite URL and MUST offer copying that URL. The product MUST NOT send the URL by email.

#### Scenario: Admin generates an invite
- **GIVEN** an admin session
- **WHEN** the admin generates an invitation
- **THEN** an unused invite exists and the product shows a URL the admin can copy

#### Scenario: Reader cannot generate an invite
- **GIVEN** a reader session
- **WHEN** they attempt to generate an invitation
- **THEN** no invite is created

### Requirement: Invite redeem requires a valid session
Redeeming an invite MUST use the Firebase uid of the current session. Opening the invite URL without a session MUST NOT grant membership. After sign-in on that URL, the same unused invite MUST be redeemable.

#### Scenario: Signed-out visitor opens the invite URL
- **GIVEN** an unused invite
- **WHEN** a visitor opens the invite URL without a session
- **THEN** they are not a member and the invite remains unused

#### Scenario: Visitor signs in on the invite URL
- **GIVEN** an unused invite and a visitor with no grant
- **WHEN** they sign in on the invite URL and redeem the invite
- **THEN** a `reader` grant exists for their uid and the invite is consumed

### Requirement: Open invite grants reader to whoever redeems it
The invite MUST NOT require that the session email match a predetermined address. Whoever holds the unused URL and a valid session MUST receive a `reader` grant on successful redeem.

#### Scenario: Different Google account than the intended person
- **GIVEN** an unused open invite created for sharing with person A
- **WHEN** person B signs in and redeems it
- **THEN** person B receives a `reader` grant and the invite is consumed

### Requirement: Invite is single-use and expiring
An invite MUST be consumed on the first successful redeem and MUST NOT grant membership after expiry or after it has been consumed.

#### Scenario: Second redeem of the same invite
- **GIVEN** an invite already consumed by one uid
- **WHEN** another session redeems the same invite
- **THEN** no grant is created for the second uid and the first grant remains

#### Scenario: Expired invite
- **GIVEN** an invite past its expiry that was never consumed
- **WHEN** a session redeems it
- **THEN** no grant is created and the invite stays unused

### Requirement: Redeem is idempotent for existing members
If the session uid already has a membership grant, redeeming a valid unused invite MUST consume the invite and MUST NOT change the existing role.

#### Scenario: Admin redeems an invite
- **GIVEN** an unused invite and a session whose grant role is `admin`
- **WHEN** they redeem the invite
- **THEN** the invite is consumed and their role remains `admin`

#### Scenario: Reader redeems an invite
- **GIVEN** an unused invite and a session whose grant role is `reader`
- **WHEN** they redeem the invite
- **THEN** the invite is consumed and they remain a reader with a single grant

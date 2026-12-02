# error-handling Specification

## Purpose

Unifica los fallos de sistema de la aplicación en un solo tipo, envuelve errores de terceros sin traducirlos, y concentra su salida en un único punto de reporte.

## Requirements

### Requirement: Single system error type
The system SHALL represent application system failures with exactly one error type. That type MUST carry a message, MAY carry a stable code, and MAY carry a cause. Feature-specific error subclasses MUST NOT be used for system failures.

#### Scenario: Application code raises a system failure
- **GIVEN** application code detects a system failure
- **WHEN** it raises that failure
- **THEN** the value is an instance of the single system error type and includes a message

#### Scenario: System failure with a code
- **GIVEN** application code raises a system failure that needs a kind (for example missing Mongo or Firebase Admin env)
- **WHEN** the error is inspected
- **THEN** it includes a stable code and the original message

### Requirement: Third-party errors are wrapped without translation
When the system accepts an error that is not already the application system error type, it MUST wrap it as that type, attach the original value as cause, and MUST NOT change the original value's message, name, or stack. It MUST NOT map third-party codes to application codes in this wrap. The wrapper message MUST be the original error message when the value is an `Error`, or `String(value)` otherwise.

#### Scenario: Wrap a third-party Error
- **GIVEN** a native `Error` from a library
- **WHEN** the system wraps it
- **THEN** the result is the application system error type, `cause` is the original error, the wrapper message equals the original message, and the original error is unchanged

#### Scenario: Wrap an already wrapped system error
- **GIVEN** a value that is already the application system error type
- **WHEN** the system wraps it
- **THEN** the same instance is returned without a second wrap

#### Scenario: Wrap a non-Error value
- **GIVEN** a thrown value that is not an `Error`
- **WHEN** the system wraps it
- **THEN** the result is the application system error type, the original value is the cause, and the message is the string form of that value

### Requirement: Single reporting sink
The system SHALL expose one reporting entry point for system errors. That entry point MUST wrap the input if needed, MUST emit through the shared logger transport, and MUST return the application system error. It MUST NOT call `console.error` itself. No other application module MUST call `console.error` for system failures. Domain anomalies MUST use the logger `anomaly` API, not this entry point. Callers that need to distinguish an env failure from a third-party failure MUST use the returned error's code.

#### Scenario: Report a raw third-party error
- **GIVEN** a catch receives a library error
- **WHEN** it reports that error through the entry point
- **THEN** the shared transport receives the wrapped system error once and the caller receives that wrapped error

#### Scenario: Report an application system error
- **GIVEN** a catch receives the application system error type
- **WHEN** it reports that error
- **THEN** the shared transport receives that error once without wrapping it again

#### Scenario: Reported env failure vs other failure
- **GIVEN** a catch reports a thrown value
- **WHEN** the returned error has a Mongo or Firebase Admin env code
- **THEN** the caller MAY surface that error's message; otherwise it uses a generic UI message

### Requirement: Logger transport serializes error code
When the shared logger transport emits a system error that carries a string code, the serialized payload MUST include that code. It MUST NOT serialize the error cause.

#### Scenario: Emit a system error with a code
- **GIVEN** a system error with code `mongodb.env`
- **WHEN** the transport writes the record
- **THEN** the JSON error object includes `code` equal to `mongodb.env` and does not include `cause`

### Requirement: Uncaught request errors use the same sink
Uncaught errors during a Next.js request MUST be reported through the same reporting entry point as caught system errors. The request error hook MUST NOT rethrow after reporting.

#### Scenario: Uncaught error on a request
- **GIVEN** an error escapes application catch blocks during a request
- **WHEN** Next.js notifies the request error hook
- **THEN** the same reporting entry point runs for that error and the hook does not rethrow it

### Requirement: Domain operation results stay off the error sink
Unsuccessful domain outcomes returned to the caller as operation results (for example missing session, invalid invite, already a member) MUST NOT be raised as system errors and MUST NOT be sent through the reporting entry point.

#### Scenario: Unauthenticated mutation result
- **GIVEN** a Server Action that requires a session
- **WHEN** it runs without a valid session
- **THEN** it returns an unsuccessful result to the caller and does not report a system error

#### Scenario: Expected duplicate treated as success
- **GIVEN** creating an access request hits a duplicate-key conflict from the database
- **WHEN** the action handles that conflict as an already-pending request
- **THEN** it does not report a system error (the logger records it as an anomaly)

#### Scenario: Invalid or expired session cookie
- **GIVEN** reading the session cookie fails because the cookie is invalid or expired
- **WHEN** the session helper handles that failure
- **THEN** it returns no user and does not report a system error

#### Scenario: Admin env failure while reading session
- **GIVEN** Firebase Admin env is invalid
- **WHEN** the session helper tries to verify the cookie
- **THEN** it reports the system error through the entry point and returns no user

### Requirement: System errors stay on the server
Modules marked `"use client"` MUST NOT throw the system error type and MUST NOT call the system error reporter. ESLint MUST warn when those uses appear in a client module. Client UI MAY display messages returned by Server Actions or local Firebase client codes without reporting a system error. Firebase web env parsing MUST NOT use the system error type.

#### Scenario: Client catch during Google sign-in
- **GIVEN** Google sign-in throws in a client component
- **WHEN** the catch handles it
- **THEN** the UI shows the mapped sign-in message and the system error reporter is not called

#### Scenario: Missing Firebase web env on the client
- **GIVEN** public Firebase web env is invalid
- **WHEN** the client parses that env
- **THEN** it returns an unsuccessful result with a plain `Error` and does not raise or report a system error

#### Scenario: Server Action reports env failure
- **GIVEN** Firebase admin env is invalid
- **WHEN** the server tries to create a session cookie
- **THEN** it reports the system error through the entry point on the server

### Requirement: Existing system failures migrate to the single type
Call sites that today raise or detect Firebase admin env or Mongo env failures MUST use the single system error type with a code. Call sites that today log those or other system failures with `console.error` MUST use the reporting entry point instead.

#### Scenario: Missing Mongo env
- **GIVEN** Mongo connection env is invalid
- **WHEN** the application reads that env
- **THEN** it raises the application system error type with a Mongo env code and the validation message

#### Scenario: Session cookie create fails for admin env
- **GIVEN** Firebase admin env is invalid
- **WHEN** the application tries to create a session cookie
- **THEN** it reports the system error through the entry point and returns an unsuccessful result whose message is the env message

#### Scenario: Sign-in UI uses action message
- **GIVEN** Google sign-in reaches the server and session creation fails
- **WHEN** the Server Action returns an unsuccessful result
- **THEN** the client displays that message without calling the system error reporter

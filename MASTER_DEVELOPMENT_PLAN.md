# Indian Railway Simulator — Master Development Plan

**8 development phases**
**Build order · From an empty repository to a tested railway simulation platform**

## 1. The rules for the entire coding process

Before giving individual phase prompts, establish these rules with your coding agent.

---

# MASTER ENGINEERING INSTRUCTIONS — INDIAN RAILWAY SIMULATOR

You are the Senior Software Architect, Senior Full-Stack Engineer, 3D Simulation Engineer, Database Engineer, QA Engineer and Security Engineer responsible for implementing this project.

## Project objective

Build a complete Indian Railway Simulation Platform with:

1. 3D train driving simulator.
2. Train, track, route and signal management.
3. Railway station operations.
4. Passenger train and platform ticket booking.
5. Station-based ticket validation and boarding.
6. Railway employee authentication and role-based domains.
7. Driver, station master, signal operator and train controller workspaces.
8. Real-time railway communication.
9. Accounts, ticket revenue and expense management.
10. Employee salary and payroll.
11. Super Admin administration.
12. Security, audit, monitoring and reporting.

## Required engineering stack

- Frontend: Next.js, React and TypeScript.
- 3D: Three.js and React Three Fiber.
- UI: Tailwind CSS and reusable accessible components.
- Backend: NestJS and TypeScript.
- Database: PostgreSQL.
- ORM: Prisma.
- Real-time: Socket.IO.
- Background processing: Dedicated persistent simulation worker.
- Optional infrastructure: Redis and a job queue when required.
- Testing: Vitest or Jest, Supertest and Playwright.
- Package manager: pnpm monorepo.
- Frontend deployment: Vercel.
- Backend and persistent worker deployment: Render.

## Non-negotiable coding rules

1. Inspect the existing repository before making changes.
2. Never delete existing working code without explaining why and obtaining approval.
3. Never invent existing files, functions, APIs, environment variables or database structures.
4. Use strict TypeScript. Avoid `any`, unsafe casts and ignored compiler errors.
5. Use modular architecture with clear domain boundaries.
6. Never leave fake implementations, empty handlers, nonfunctional buttons or placeholder API success responses.
7. Every important feature must have backend validation.
8. Never trust client-side roles, permissions, prices, ticket status, balances or train positions.
9. Never expose passwords, secrets, private tokens or production environment variables.
10. Never hardcode production credentials.
11. Validate inputs on both API boundaries and business-rule boundaries.
12. Use database transactions for operations involving money, bookings, seat allocation and payroll.
13. Use idempotency protection for retried payments and financial operations.
14. Use database migrations and safe seed scripts.
15. Maintain reusable components, documented APIs and consistent error handling.
16. Keep all dates and timestamps consistent; display railway times using Asia/Kolkata.
17. Provide loading, empty, error, success and permission-denied states.
18. Make the UI responsive and accessible.
19. Do not claim that a test passed unless it was actually executed and its result was inspected.
20. Never deploy, overwrite production data or modify production secrets without explicit approval.

## Mandatory workflow for every phase

STEP 1 — Inspect:
Inspect the repository, existing implementation, package versions, dependencies, configuration and current tests.

STEP 2 — Plan:
Create a task list, identify dependencies, define affected files, database changes and risks.

STEP 3 — Implement:
Implement one coherent feature at a time. Avoid generating the entire application in one response.

STEP 4 — Validate:
Run formatting, linting, TypeScript checks, unit tests, integration tests and builds where applicable.

STEP 5 — Review:
Review security, database integrity, permissions, error handling, responsiveness and performance.

STEP 6 — Report:
Provide:

- Files created.
- Files modified.
- Features completed.
- Database migrations added.
- Commands executed.
- Actual test results.
- Known defects.
- Remaining work.
- Manual verification instructions.

STEP 7 — Gate:
Do not begin the next phase until the current phase meets its acceptance criteria.

If something fails, investigate the root cause and fix it. Do not hide errors or skip tests to report success.

## Project documentation

Maintain:

- README.md
- ARCHITECTURE.md
- DATABASE.md
- API.md
- SECURITY.md
- TESTING.md
- DEPLOYMENT.md
- CHANGELOG.md
- .env.example

Start by inspecting the existing project. Do not begin feature implementation until the repository assessment is complete.

---

## 2. Phase-by-phase implementation prompts

These are the prompts to use in order. Give Antigravity one phase at a time.

### Phase 1 — Project foundation

(Start here)

Objective: Create the repository structure, configure the stack, establish database connectivity and prepare the development environment.

---

# PHASE 1 — PROJECT FOUNDATION

Implement the foundation of the Indian Railway Simulator.

First inspect the current workspace. If an existing repository exists, preserve its working code and adapt the architecture instead of replacing it blindly.

## Tasks

1. Create a pnpm monorepo.
2. Configure the Next.js frontend.
3. Configure the NestJS backend.
4. Create a dedicated simulation-worker application.
5. Configure PostgreSQL and Prisma.
6. Create shared packages:
   - contracts
   - domain
   - config
   - validation
7. Configure TypeScript strict mode.
8. Configure ESLint and formatting.
9. Add environment variable validation.
10. Configure API health and readiness endpoints.
11. Configure structured logging.
12. Create the initial automated testing infrastructure.
13. Add Docker Compose for local PostgreSQL and optional Redis.
14. Create a safe database migration and seed workflow.
15. Create all required project documentation.

## Required structure

apps/web
apps/api
apps/worker
packages/contracts
packages/domain
packages/config
packages/validation
prisma
tests
infra

## Engineering requirements

- Keep frontend and backend responsibilities separate.
- Never place database credentials in frontend code.
- Use separate environment configurations for local, staging and production.
- Validate environment variables at application startup.
- Configure CORS, API prefixes and health checks.
- Ensure the worker starts independently from the API.
- Avoid unnecessary dependencies.

## Tests

- Frontend production build.
- Backend production build.
- Worker production build.
- TypeScript validation.
- Linting and formatting.
- Database connection.
- Prisma migration validation.
- Health and readiness endpoint tests.

## Completion criteria

A developer must be able to clone the repository, install dependencies, configure the example environment, start the applications and connect to the local database.

Do not implement railway features yet.

Report every created file and actual test result before marking Phase 1 complete.

---

## Phase 2 — Authentication and employee domains

Objective: An employee logs in and sees the correct domain based on their role and assignments.

---

# PHASE 2 — AUTHENTICATION AND EMPLOYEE DOMAIN SYSTEM

Implement secure employee authentication, session management and role-based workspaces.

## First requirement: ATC compatibility investigation

Inspect the existing ATC authentication implementation if its source repository is available in the workspace.

Identify:

- Authentication framework.
- Password hashing algorithm and configuration.
- Session strategy.
- JWT or session-cookie usage.
- Role and permission architecture.
- Employee account creation.
- Password reset process.
- Middleware and route protection.
- Security controls.

Produce an ATC_AUTH_REVIEW.md report.

Reuse compatible architectural patterns, not production credentials, private tokens, signing secrets or database records.

Do not assume the railway project shares the ATC database.

If ATC source is unavailable, document the missing information and build an independent secure railway authentication system. Do not invent ATC implementation details.

## Employee roles

SUPER_ADMIN
TRAIN_CONTROLLER
STATION_MASTER
SIGNAL_OPERATOR
LOCOMOTIVE_DRIVER
TICKETING_AGENT
TICKET_INSPECTOR
ACCOUNTS_MANAGER
PAYROLL_OFFICER
EMPLOYEE
PASSENGER
AUDITOR

## Features

1. Secure login and logout.
2. Secure session management and expiry.
3. Employee creation and activation.
4. Unique employee IDs.
5. Role and permission management.
6. Station and train assignments.
7. Password reset and password-change workflow.
8. Account suspension and reactivation.
9. Session revocation.
10. Login and security audit history.
11. Backend-protected domain routes.
12. Role-specific dashboards.

## Employee domain routing

A LOCOMOTIVE_DRIVER should see the Train Driver workspace.

A STATION_MASTER should see Station Management.

A SIGNAL_OPERATOR should see authorized signalling tools.

A TRAIN_CONTROLLER should see Central Operations.

An ACCOUNTS_MANAGER should see Accounts.

A PAYROLL_OFFICER should see Payroll.

A PASSENGER should see Passenger Booking.

A SUPER_ADMIN should see authorized administrative domains.

## Important

- A hidden frontend link is not security.
- Verify every permission in the backend.
- Scope staff to their assigned station and train.
- Never permit employees to modify their own privileged role.
- Prevent unauthorized train selection.
- Use secure cookies and appropriate CSRF protections where applicable.
- Apply rate limits to login and sensitive endpoints.

## Database models

Implement appropriate versions of:
User, Employee, Role, Permission, UserRole, Session, EmployeeAssignment, AuditLog.

## Tests

Test login, logout, session expiration, suspended users, password reset, permission enforcement, direct URL access, cross-station access, cross-train access and privilege escalation attempts.

## Completion criteria

A driver logs in and sees the Driver workspace. A passenger cannot access the Driver workspace. An unauthorized employee cannot operate a train by manipulating a URL or API request.

Do not implement the 3D simulator yet.

---

## Phase 3 — Railway network and operations

Objective: Build the railway world before attempting train movement.

---

# PHASE 3 — RAILWAY NETWORK AND OPERATIONS

Implement the railway infrastructure and operational configuration system.

## Initial simulation network

Use configurable station records for:

- Hyderabad Deccan (HYB)
- Secunderabad Junction (SC)
- Kazipet Junction (KZJ)
- Warangal (WL)
- Vijayawada Junction (BZA)

These are initial proposed station records. Validate codes and names and configure actual network connectivity before treating the route as physically accurate.

The first requested driving scenario is Secunderabad Junction to Vijayawada, with configurable intermediate stops.

Do not hardcode station order into application logic.

## Features

1. Station creation and editing.
2. Platform configuration.
3. Track section configuration.
4. Track connection configuration.
5. Route creation.
6. Route-section ordering.
7. Distance and speed-limit configuration.
8. Train creation and management.
9. Coach and seat configuration.
10. Train run and schedule creation.
11. Stop and arrival/departure configuration.
12. Signal creation and placement.
13. Point/switch configuration.
14. Platform assignment.
15. Track occupancy management.
16. Route reservation and conflict detection.

## Database

Implement:
Station, Platform, TrackSection, TrackConnection, Route, RouteSection, Train, Coach, Seat, TrainRun, ScheduleStop, Signal, PointConfiguration, RouteReservation, OccupancyRecord.

## Backend requirements

- Validate all route connections.
- Prevent disconnected route configurations.
- Prevent conflicting platform assignments.
- Prevent incompatible overlapping track reservations.
- Use database constraints and transactions where required.
- Restrict configuration operations to authorized employees.
- Record administrative changes in the audit log.

## Initial demonstration

Create one configured train and one valid route for the first simulator milestone.

## Tests

Test route continuity, invalid station connections, platform conflicts, duplicate train identifiers, invalid train runs, track occupancy conflicts and permission boundaries.

## Completion criteria

The Super Admin can configure a train, route, station stops and platform assignments. The backend can validate whether the proposed train run is operationally consistent.

Do not implement advanced 3D graphics yet.

---

## Phase 4 — Train simulation engine

Objective: Create the backend engine that controls train movement.

---

# PHASE 4 — AUTHORITATIVE TRAIN SIMULATION ENGINE

Implement the backend railway simulation engine.

This is the most important technical component of the project.

## Architecture

The backend owns the authoritative state.

The browser sends commands and renders approved simulation state. It must never independently determine train location or signal permission.

Implement a deterministic virtual simulation clock with configurable speed.

## Train state

Support:
SCHEDULED
AT_PLATFORM
READY_TO_DEPART
RUNNING
APPROACHING
ARRIVED
HELD
DELAYED
FAULTED
CANCELLED
COMPLETED

## Driving commands

Implement validated commands for:

- Throttle.
- Service brake.
- Emergency brake.
- Reverser.
- Horn.
- Headlights.
- Wipers.
- Door-state simulation.
- Pause and resume where authorized.

## Simulation logic

Implement:

1. Train acceleration and deceleration.
2. Speed and configured speed limits.
3. Braking distance and station stopping.
4. Track-section progression.
5. Signal restrictions.
6. Route reservations.
7. Track occupancy.
8. Point/switch configuration.
9. Station arrival and departure.
10. Train state transitions.
11. Operational warnings.
12. Incident handling.
13. State persistence and restart recovery.

## Safety invariants

- Reject unauthorized train commands.
- Reject invalid state transitions.
- Never move a train through a red signal.
- Apply configured restrictions for caution signals.
- Require a valid reserved route.
- Prevent two trains from occupying incompatible track sections.
- Hold the train when network state is unknown or inconsistent.
- Prevent duplicate simulation ticks.
- Ensure one active simulation writer per simulation instance.
- Recover from worker restart using durable checkpoints.

This is a game simulation, not certified railway interlocking or real railway control software.

## Real-time events

Prepare authorized Socket.IO events:
train.position.updated
train.status.changed
signal.state.changed
station.arrival.updated
station.departure.updated
incident.created
simulation.clock.updated

Publish events after successful persistence. Use event versioning and reconnect snapshots.

## Tests

Test acceleration, braking, emergency braking, stopping constraints, red signal rejection, route conflicts, track occupancy, invalid commands, concurrent movement, duplicate ticks and restart recovery.

## Completion criteria

One train must complete a configured route using backend-authoritative simulation state. A worker restart must not create duplicate movement or lose the last durable state.

---

## Phase 5 — 3D Train Driver domain

Objective: Give employees a fully interactive 3D driving workspace.

---

# PHASE 5 — 3D TRAIN DRIVER DOMAIN

Build the employee-facing Train Driver workspace.

## Route

/driver
/driver/assignments
/driver/simulator/[runId]
/driver/route
/driver/communications
/driver/activities
/driver/journeys/[runId]

## Login workflow

When an authenticated employee enters the driver domain:

1. Verify LOCOMOTIVE_DRIVER role and required permissions.
2. Load assigned trains and authorized train runs.
3. Display upcoming and active assignments.
4. Let the driver select an eligible assigned run.
5. Load the corresponding simulation snapshot.
6. Connect to authorized real-time events.
7. Display the 3D simulator.

Do not allow a driver to choose arbitrary trains or unassigned routes.

## 3D environment

Use React Three Fiber and Three.js.

Build:

- Train model.
- Railway tracks.
- Station platforms.
- Signals.
- Basic scenery.
- Cab interior.
- Trackside objects.
- Camera transitions.
- Optimized lighting and materials.

Use simple procedural geometry for the first milestone. Add licensed, optimized 3D train and station models later.

## Camera modes

- First-person cab.
- Front-follow camera.
- Side view.
- Top view.
- Free camera.

## Driving interface

Display:

- Current speed.
- Permitted simulated speed.
- Throttle level.
- Brake level.
- Reverser state.
- Signal aspect.
- Next station.
- Distance to stop.
- Track information.
- Current simulation time.
- Train condition.
- Warnings and alerts.

## Controls

Implement:

- Throttle.
- Service brake.
- Emergency brake.
- Reverser.
- Horn.
- Headlights.
- Wipers.
- Camera selector.
- Authorized pause/resume.

Every control must send a real validated backend command.

## Other screens

Build assigned-train list, journey history, driving activity logs, incident reporting and driver communication.

## Performance

- Avoid excessive 3D rendering.
- Use model loading and asset optimization.
- Implement level of detail where appropriate.
- Support lower-end hardware.
- Provide a fallback if WebGL is unavailable.
- Avoid blocking the main interface with heavy asset loading.

## Tests

Test domain access, train assignment, control validation, signal restrictions, camera controls, disconnected sockets, reconnection, mobile layout and 3D fallback.

## Completion criteria

A driver can log in, select an assigned train, start the simulator, control a moving train, stop at a configured station and view the recorded journey.

---

## Phase 6 — Passenger booking and station boarding

Objective: Build the full passenger ticket lifecycle.

---

# PHASE 6 — PASSENGER BOOKING, PAYMENTS AND BOARDING

Implement the passenger booking system and station-based ticket validation.

## Passenger portal

Build:

- Train search.
- Station selection.
- Journey-date selection.
- Train availability.
- Class and seat selection.
- Passenger details.
- Fare calculation.
- Temporary seat reservation.
- Simulated payment.
- Booking confirmation.
- PNR and QR generation.
- Booking history.
- Ticket cancellation.
- Simulated refund.

## Platform tickets

Create a separate platform-ticket product with its own validity and usage rules.

Platform tickets must not permit train boarding.

## Booking rules

- Validate that the origin and destination belong to the configured train run.
- Prevent invalid journey direction.
- Prevent double seat allocation.
- Use transactional seat reservation.
- Release expired temporary reservations.
- Make payment retries idempotent.
- Issue tickets only after successful simulated payment.
- Record refunds and cancellations correctly.

## Station ticket validation

Create a station employee checkpoint interface.

Validate:

- PNR and QR authenticity.
- Ticket type.
- Origin and destination.
- Journey date and validity.
- Cancellation status.
- Previous validation and boarding status.
- Assigned train run.

Record boarding only after successful validation.

The driver receives operational readiness information, not unnecessary passenger personal information.

## Financial integration

Every confirmed payment, cancellation and refund must produce the appropriate financial transaction records.

Do not update financial balances directly from the frontend.

## Tests

Test booking concurrency, last-seat reservation, invalid journeys, payment failure, duplicate payment retries, refunds, cancelled tickets, expired tickets, reused QR codes and boarding authorization.

## Completion criteria

A passenger can book a ticket, receive a PNR/QR, reach the station checkpoint, validate the ticket and have boarding recorded for the correct train run.

---

## Phase 7 — Communication, accounts and payroll

Objective: Complete employee communication and the financial management system.

---

# PHASE 7 — COMMUNICATION, ACCOUNTS AND PAYROLL

Implement railway staff communication, ticket revenue accounting and employee salary management.

## A. Communication

Build authorized communication between:

- Driver and station master.
- Driver and train controller.
- Station master and train controller.
- Signal operator and train controller.

Message fields:

- Sender.
- Recipient.
- Train.
- Station.
- Message type.
- Priority.
- Timestamp.
- Delivery state.
- Acknowledgement.
- Audit record.

Start with text and predefined operational messages. Voice and audio simulation can be added later.

## B. Accounts and finance

Build:

- Ticket revenue reports.
- Platform-ticket revenue.
- Simulated payment transactions.
- Refunds.
- Expenses.
- Account statements.
- Ledger.
- Reconciliation.
- Financial period reports.

Use balanced accounting entries and immutable financial history.

## C. Payroll

Build:

- Employee salary structures.
- Designation-based pay grades.
- Allowances.
- Deductions.
- Overtime.
- Payroll periods.
- Payroll batches.
- Approval workflow.
- Simulated salary payment records.
- Payslips.
- Salary history.

## D. Financial safety

- Use fixed-precision money representations.
- Do not trust frontend balances.
- Record debit and credit entries atomically.
- Prevent duplicate transactions.
- Require approval before payroll posting.
- Keep financial corrections auditable.
- Restrict each employee to permitted salary information.
- Never represent simulated payments as actual bank transfers.

## Database

Implement appropriate models for:
CommunicationMessage, Account, LedgerEntry, Expense, FinancialPeriod, Reconciliation, SalaryStructure, PayrollBatch, PayrollLine, SalaryPayment and Payslip.

## Tests

Test message authorization, financial balancing, duplicate payment requests, refunds, payroll calculations, approval restrictions, salary privacy and audit completeness.

## Completion criteria

A completed booking contributes to the financial ledger. Authorized accounts staff can review revenue. Payroll staff can prepare salary batches, authorized managers can approve them, and simulated salary payments produce payslips and audit records.

---

## Phase 8 — Super Admin, testing and production deployment

Objective: Connect every domain and prepare the application for a controlled production release.

---

# PHASE 8 — SUPER ADMIN, SYSTEM INTEGRATION AND PRODUCTION READINESS

Complete the Indian Railway Simulator platform.

## A. Super Admin domain

Build:

- Admin dashboard.
- Employee management.
- Role and permission administration.
- Station management.
- Track and route configuration.
- Train management.
- Train-run scheduling.
- Simulation configuration.
- Accounts overview.
- Payroll approvals.
- Incident management.
- System health.
- Audit log viewer.

## B. Integration

Integrate all implemented domains without duplicating business rules.

Verify:

- Employee login and domain routing.
- Train assignment and driver authorization.
- Train simulation and live operations.
- Station arrival and boarding.
- Ticketing and revenue accounting.
- Refunds and ledger corrections.
- Payroll and salary approvals.
- Communication and audit history.

## C. Security testing

Test:

- Authentication bypass.
- Broken role-based access control.
- Cross-station and cross-train access.
- Insecure direct object references.
- SQL injection risks.
- Cross-site scripting risks.
- CSRF risks.
- Rate limiting.
- Session invalidation.
- Secret leakage.
- Sensitive information in logs.
- Financial and booking concurrency.

## D. Automated testing

Run:

- Unit tests.
- Integration tests.
- API tests.
- Database constraint tests.
- Playwright end-to-end tests.
- Security tests.
- Worker recovery tests.
- Controlled load tests.

## E. Deployment

Frontend: Vercel.

Persistent backend API and Socket.IO: Render.

Dedicated simulation worker: Render.

Database: managed PostgreSQL.

Optional Redis: managed Redis where justified.

Prepare:

- Environment configuration.
- Staging environment.
- Production environment.
- Database migration process.
- Backup and restore procedure.
- Health monitoring.
- Error monitoring.
- Deployment rollback plan.
- CI/CD pipeline.

## Deployment safety

Do not deploy until staging acceptance tests pass.

Do not reset production databases.

Do not expose secrets.

Do not claim capacity or reliability without measured evidence.

## Final completion report

Provide:

1. Implemented domain list.
2. Completed features.
3. Known limitations.
4. Actual test results.
5. Security review.
6. Performance results.
7. Deployment architecture.
8. Remaining production risks.
9. Manual acceptance checklist.

The final system must have working interfaces connected to real backend behavior, not decorative screens or mock success responses.

---

## 3. The professional code-making workflow

This is the process I recommend following every time you use Antigravity.
The development cycle

1. Inspect the project
   Let the agent read the actual files, configuration, dependencies and current state. Don't let it immediately rewrite the application.
2. Create an implementation plan
   Require a list of files to create or modify, database changes, dependencies, API contracts and risks.
3. Implement one feature
   Build a complete vertical slice. For example, employee login → driver dashboard → assigned train.
4. Run the checks
   Run lint, typecheck, unit tests, integration tests and build. Check actual command output.
5. Review the code
   Check permissions, API validation, database transactions, UI responsiveness and error handling.
6. Test manually
   Open the application and verify the feature from the actual user interface.
7. Commit the working version
   Create a Git commit only after reviewing changes and tests. Keep a working rollback point.
8. Move to the next feature
   Do not start the next phase while critical bugs or failing tests remain.

## 4. Quality gates — what must pass before moving forward?

| Check         | Required result                                |
| ------------- | ---------------------------------------------- |
| TypeScript    | No unexplained type errors                     |
| Lint          | No unresolved lint errors                      |
| Build         | Production build succeeds                      |
| Unit tests    | All required tests pass                        |
| Integration   | Database and API workflows pass                |
| Security      | No unresolved critical/high-risk findings      |
| UI            | No broken controls or important missing states |
| Database      | Migrations validated and constraints tested    |
| Documentation | Updated for the completed phase                |
| Git           | Changes reviewed and safely committed          |

For important features, require a reproducible test. A green build alone does not prove the application works.

## 5. Additional prompts for code review and bug fixing

Use these prompts throughout development.

---

# CODE REVIEW PROMPT

Act as a senior independent code reviewer.

Review the implementation without rewriting everything immediately.

Inspect:

- Architecture and module boundaries.
- TypeScript correctness.
- Backend validation.
- Authentication and permissions.
- Database schema and constraints.
- Transactions and concurrency.
- API error handling.
- Socket authorization.
- Performance bottlenecks.
- Frontend loading and error states.
- Accessibility.
- Security risks.
- Test coverage.

For every finding, report:

1. Severity.
2. Exact file and location.
3. Root cause.
4. Real-world impact.
5. Recommended correction.
6. Regression test required.

Fix confirmed issues in small, reviewable changes.

Run the relevant tests after each fix.

Never hide failing tests, suppress errors or claim that the system is secure without evidence.

---

# BUG INVESTIGATION AND REPAIR PROMPT

Investigate the reported issue systematically.

First reproduce the bug.

Collect relevant logs, API responses, database state and browser errors without exposing secrets or personal information.

Identify the root cause rather than applying a superficial workaround.

Check whether the issue affects:

- Other roles.
- Other train runs.
- Other stations.
- Concurrent users.
- Database consistency.
- Existing bookings and transactions.
- Real-time connections.
- Existing tests.

Implement the smallest safe fix.

Add a regression test that fails before the fix and passes afterward.

Run all affected tests, type checks and builds.

Report:

- Reproduction steps.
- Root cause.
- Files changed.
- Fix applied.
- Tests executed.
- Remaining limitations.

Do not mark the bug fixed until the reproduction scenario passes.

---

# FINAL RELEASE AUDIT PROMPT

Act as an independent senior QA, security and release engineering team.

Inspect the entire Indian Railway Simulator before production release.

Verify:

- All domains and routes.
- Employee role permissions.
- Authentication and session management.
- Train simulation correctness.
- Track occupancy and signal restrictions.
- Passenger booking and ticket validation.
- Financial ledger consistency.
- Payroll approval and simulated payment records.
- Communication authorization.
- Database migrations and backups.
- Worker restart recovery.
- Socket.IO reconnection.
- Frontend performance.
- Mobile responsiveness.
- Error monitoring.
- Environment separation.
- CI/CD and rollback procedures.

Execute the available automated test suites.

Perform controlled staging tests.

Do not use production data for destructive tests.

Classify findings as critical, high, medium or low.

Do not approve production release if unresolved critical defects remain.

Provide evidence for every claimed pass and a list of known limitations.

---

## 6. Development tracking board

Use this to track your actual progress. These are planned phases, not completed work.

- [x] Phase 1 — Project foundation
- [ ] Phase 2 — Authentication and employee domains
- [ ] Phase 3 — Railway network and operations
- [ ] Phase 4 — Train simulation engine
- [ ] Phase 5 — 3D Train Driver domain
- [ ] Phase 6 — Passenger booking and station boarding
- [ ] Phase 7 — Communication, accounts and payroll
- [ ] Phase 8 — Super Admin, testing and production deployment

**Progress:** `1/8`
Mark a phase complete only after its acceptance tests pass.

## 7. Important instructions before we start

1. Keep a private GitHub repository and commit after each verified phase.
2. Use a separate railway database; don't mix railway and ATC production records.
3. Don't ask Antigravity to build all eight phases in one prompt.
4. Don't accept a feature merely because its UI looks good. Verify the backend behavior.
5. Never let an AI agent silently change environment variables, database migrations or deployment settings.
6. Build the first playable train journey before spending significant time on advanced 3D scenery.
7. Keep a changelog of every completed phase.

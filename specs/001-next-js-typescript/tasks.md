# Tasks: 文化祭校内フロアマップナビゲーションシステム

**Input**: Design documents from `/specs/001-next-js-typescript/`
**Prerequisites**: plan.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

## Execution Flow (main)
```
1. Load plan.md from feature directory ✅
   → Tech stack: Next.js 14, React 18, TypeScript 5.x, Tailwind CSS, Canvas API
   → Structure: Single Next.js project (フロントエンド重視、APIルート使用)
2. Load design documents ✅:
   → data-model.md: Classroom, FloorMap, NavigationPoint, Route, Event entities
   → contracts/: api-spec.md (5 endpoints)
   → quickstart.md: Phase 1 PoC scenarios
3. Generate tasks by category ✅:
   → Setup: Next.js project, dependencies, TypeScript config
   → Tests: contract tests, integration tests (TDD必須)
   → Core: models, libraries, components, API routes
   → Integration: Canvas rendering, search engine, route calculator
   → Polish: unit tests, performance, E2E tests
4. Task rules applied ✅:
   → Different files/components = [P] parallel
   → Same file/API route = sequential
   → Tests MUST come before implementation
5. Dependencies validated ✅
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **File paths**: All paths relative to project root

## Phase 3.1: Setup
- [ ] T001 Create Next.js 14 project structure with TypeScript and Tailwind CSS
- [ ] T002 Configure package.json dependencies (React 18, Canvas API types, Jest, Playwright)
- [ ] T003 [P] Setup ESLint and Prettier configuration for TypeScript/React
- [ ] T004 [P] Configure Jest testing environment with React Testing Library
- [ ] T005 [P] Setup Playwright E2E testing configuration
- [ ] T006 Create project directory structure per plan.md (`src/components/`, `src/lib/`, `src/types/`, `src/data/`)

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**

### Contract Tests (API Endpoints)
- [ ] T007 [P] Contract test GET /api/floors/{floor} in `__tests__/contracts/test-floors-api.test.ts`
- [ ] T008 [P] Contract test GET /api/classrooms/search in `__tests__/contracts/test-classrooms-search.test.ts`
- [ ] T009 [P] Contract test GET /api/classrooms/{id} in `__tests__/contracts/test-classrooms-get.test.ts`
- [ ] T010 [P] Contract test POST /api/routes/calculate in `__tests__/contracts/test-routes-calculate.test.ts`
- [ ] T011 [P] Contract test GET /api/events in `__tests__/contracts/test-events-api.test.ts`

### Integration Tests (Core Scenarios)
- [ ] T012 [P] Integration test floor map display in `__tests__/integration/test-floor-display.test.ts`
- [ ] T013 [P] Integration test floor switching in `__tests__/integration/test-floor-switching.test.ts`
- [ ] T014 [P] Integration test tile rendering in `__tests__/integration/test-tile-rendering.test.ts`
- [ ] T015 [P] Integration test classroom search in `__tests__/integration/test-classroom-search.test.ts`
- [ ] T016 [P] Integration test route calculation in `__tests__/integration/test-route-calculation.test.ts`

## Phase 3.3: Data Models and Types (ONLY after tests are failing)
- [ ] T017 [P] Classroom interface in `src/types/classroom.ts`
- [ ] T018 [P] FloorMap interface in `src/types/floor-map.ts`
- [ ] T019 [P] NavigationPoint interface in `src/types/navigation-point.ts`
- [ ] T020 [P] Route interface in `src/types/route.ts`
- [ ] T021 [P] Event interface in `src/types/event.ts`
- [ ] T022 [P] TileType enum in `src/types/tile-type.ts`

## Phase 3.4: Core Libraries (map-renderer, search-engine, route-calculator)
- [ ] T023 [P] FloorMapRenderer class in `src/lib/map-renderer/floor-map-renderer.ts`
- [ ] T024 [P] TileRenderer utility in `src/lib/map-renderer/tile-renderer.ts`
- [ ] T025 [P] CanvasUtils helper in `src/lib/map-renderer/canvas-utils.ts`
- [ ] T026 [P] SearchEngine class in `src/lib/search-engine/search-engine.ts`
- [ ] T027 [P] SearchIndex utility in `src/lib/search-engine/search-index.ts`
- [ ] T028 [P] RouteCalculator class in `src/lib/route-calculator/route-calculator.ts`
- [ ] T029 [P] PathFinder A* algorithm in `src/lib/route-calculator/path-finder.ts`

## Phase 3.5: React Components
- [ ] T030 [P] FloorMapCanvas component in `src/components/FloorMapCanvas.tsx`
- [ ] T031 [P] FloorSelector component in `src/components/FloorSelector.tsx`
- [ ] T032 [P] SearchBox component in `src/components/SearchBox.tsx`
- [ ] T033 [P] NavigationControls component in `src/components/NavigationControls.tsx`
- [ ] T034 Main App component integration in `src/pages/index.tsx`

## Phase 3.6: API Routes (Sequential - shared Next.js routing)
- [ ] T035 GET /api/floors/[floor] endpoint in `src/pages/api/floors/[floor].ts`
- [ ] T036 GET /api/classrooms/search endpoint in `src/pages/api/classrooms/search.ts`
- [ ] T037 GET /api/classrooms/[id] endpoint in `src/pages/api/classrooms/[id].ts`
- [ ] T038 POST /api/routes/calculate endpoint in `src/pages/api/routes/calculate.ts`
- [ ] T039 GET /api/events endpoint in `src/pages/api/events.ts`

## Phase 3.7: Test Data and Configuration
- [ ] T040 [P] Create floor-1.json test data in `src/data/floors/floor-1.json`
- [ ] T041 [P] Create floor-2.json test data in `src/data/floors/floor-2.json`
- [ ] T042 [P] Create floor-3.json test data in `src/data/floors/floor-3.json`
- [ ] T043 [P] Create classrooms.json test data in `src/data/classrooms/classrooms.json`
- [ ] T044 [P] Create navigation-points.json in `src/data/navigation/navigation-points.json`

## Phase 3.8: Integration and Polish
- [ ] T045 Connect FloorMapCanvas to API data loading
- [ ] T046 Implement Canvas performance optimizations (offscreen rendering, memoization)
- [ ] T047 Add error handling and loading states
- [ ] T048 Implement responsive design and mobile touch handling
- [ ] T049 [P] Unit tests for SearchEngine in `__tests__/unit/test-search-engine.test.ts`
- [ ] T050 [P] Unit tests for RouteCalculator in `__tests__/unit/test-route-calculator.test.ts`
- [ ] T051 [P] Unit tests for FloorMapRenderer in `__tests__/unit/test-floor-map-renderer.test.ts`
- [ ] T052 Performance tests (フロア切り替え <500ms, 初期ロード <3秒)
- [ ] T053 [P] E2E tests with Playwright in `__tests__/e2e/test-floor-navigation.spec.ts`
- [ ] T054 [P] Update README.md with setup and usage instructions

## Dependencies
**Critical Dependencies (Must Respect Order)**:
- Setup (T001-T006) before everything
- Tests (T007-T016) MUST fail before implementation (T017+)
- Data Models (T017-T022) before Libraries (T023-T029)
- Libraries (T023-T029) before Components (T030-T034)
- Components (T030-T034) before API Routes (T035-T039)
- Test Data (T040-T044) can run parallel with models
- Integration (T045-T048) after all core implementation
- Polish (T049-T054) after integration

**Parallel Groups (Can Run Simultaneously)**:
```
Group 1 (Setup): T003, T004, T005 (different config files)
Group 2 (Contract Tests): T007-T011 (different test files)
Group 3 (Integration Tests): T012-T016 (different test files)
Group 4 (Data Models): T017-T022 (different type files)
Group 5 (Libraries): T023-T029 (different lib modules)
Group 6 (Components): T030-T033 (different component files)
Group 7 (Test Data): T040-T044 (different JSON files)
Group 8 (Unit Tests): T049-T051 (different test files)
Group 9 (Final Polish): T053, T054 (E2E + docs)
```

## Parallel Example
```bash
# Phase 3.2 Contract Tests (all can run together):
Task: "Contract test GET /api/floors/{floor} in __tests__/contracts/test-floors-api.test.ts"
Task: "Contract test GET /api/classrooms/search in __tests__/contracts/test-classrooms-search.test.ts"
Task: "Contract test GET /api/classrooms/{id} in __tests__/contracts/test-classrooms-get.test.ts"
Task: "Contract test POST /api/routes/calculate in __tests__/contracts/test-routes-calculate.test.ts"
Task: "Contract test GET /api/events in __tests__/contracts/test-events-api.test.ts"

# Phase 3.4 Libraries (all independent modules):
Task: "FloorMapRenderer class in src/lib/map-renderer/floor-map-renderer.ts"
Task: "TileRenderer utility in src/lib/map-renderer/tile-renderer.ts"
Task: "SearchEngine class in src/lib/search-engine/search-engine.ts"
Task: "RouteCalculator class in src/lib/route-calculator/route-calculator.ts"
```

## Notes
- **TDD Enforcement**: All tests (T007-T016) MUST be failing before any implementation begins
- **[P] tasks**: Different files, no shared dependencies, can run in parallel
- **Sequential tasks**: API routes share Next.js routing, components may share state
- **Phase 1 PoC Focus**: T001-T034 cover フロア表示 and フロア切り替え requirements
- **Constitutional Compliance**: Tests-first, library-based architecture, simple patterns

## Task Generation Rules Applied
1. **From Contracts (api-spec.md)**: Each endpoint → contract test (T007-T011) + implementation (T035-T039)
2. **From Data Model**: Each entity → interface (T017-T022) + related library code
3. **From Quickstart Scenarios**: Floor display → integration tests (T012-T016)
4. **TDD Ordering**: All tests before any implementation
5. **Library Architecture**: Independent lib modules (map-renderer, search-engine, route-calculator)
6. **Dependencies**: Types → Libraries → Components → API Routes → Integration

## Validation Checklist ✅
- [x] All contracts have corresponding tests (T007-T011 → T035-T039)
- [x] All entities have model tasks (Classroom, FloorMap, etc. → T017-T022)
- [x] All tests come before implementation (T007-T016 before T017+)
- [x] Parallel tasks truly independent (different files, no shared state)
- [x] Each task specifies exact file path
- [x] No [P] task modifies same file as another [P] task
- [x] Quickstart scenarios covered in integration tests
- [x] Constitutional requirements respected (TDD, libraries, simplicity)

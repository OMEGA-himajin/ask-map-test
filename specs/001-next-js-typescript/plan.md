# Implementation Plan: 文化祭校内フロアマップナビゲーションシステム

**Branch**: `001-next-js-typescript` | **Date**: 2025年9月10日 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/home/omega/ask-map-test/specs/001-next-js-typescript/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
4. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
5. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, or `GEMINI.md` for Gemini CLI).
6. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
7. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
8. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
文化祭来場者向けの校内フロアマップナビゲーションシステム。タイルベースの可視化でフロアマップを表示し、教室検索・経路表示機能を提供。段階的開発でフロア表示PoCから開始し、検索・ルート・イベント機能を順次追加。Next.js/TypeScriptによるWebアプリケーション。

## Technical Context
**Language/Version**: TypeScript 5.x, Node.js 18+  
**Primary Dependencies**: Next.js 14, React 18, Tailwind CSS, Canvas API または SVG  
**Storage**: JSON ファイル（教室データ、フロアマップデータ）、将来的にはDB検討  
**Testing**: Jest, React Testing Library, Playwright（E2E）  
**Target Platform**: Webブラウザ（モバイル対応）  
**Project Type**: web - Frontend重視、簡易バックエンド  
**Performance Goals**: 3000同時ユーザー対応、フロア切り替え<500ms、初期ロード<3秒  
**Constraints**: レスポンシブデザイン必須、タイル表示性能、文字列検索正規化  
**Scale/Scope**: 校内全フロア、100-200教室規模、4フェーズ段階開発

## Constitution Check
*ゲート: フェーズ0リサーチ前に通過必須。フェーズ1設計後に再チェック。*

**簡潔性**:
- プロジェクト: 1 (max 3 - Next.jsウェブアプリ)
- フレームワーク直接使用? ✅ (Next.js APIルート、React直接使用)
- 単一データモデル? ✅ (教室、フロアマップ、ルートエンティティ)
- パターン回避? ✅ (Repository/UoW不使用、シンプルなサービス層)

**アーキテクチャ**:
- 各機能をライブラリ化? 部分的 (map-renderer, route-calculator, search-engine)
- ライブラリ一覧: map-renderer（フロア表示）, search-engine（教室検索）, route-calculator（経路計算）
- ライブラリ毎のCLI: [要検討 - Webアプリのためオプション]
- ライブラリドキュメント: llms.txt形式計画済み

**テスト (NON-NEGOTIABLE)**:
- RED-GREEN-Refactorサイクル実施? ✅ 計画済み
- Gitコミットでテスト先行? ✅ TDD原則に従う
- 順序: Contract→Integration→E2E→Unit厳守? ✅
- 実依存関係使用? ✅ (実際のJSON、実ブラウザ)
- 統合テスト対象: 新ライブラリ、コントラクト変更、共有スキーマ ✅

**可観測性**:
- 構造化ログ含む? ✅ (コンソールログ、エラートラッキング)
- フロントエンド→バックエンドログ? N/A (主にフロントエンド)
- エラーコンテキスト十分? ✅ 計画済み

**バージョニング**:
- バージョン番号付与? ✅ (1.0.0開始)
- BUILD変更毎インクリメント? ✅
- 破壊的変更処理? ✅ (並列テスト、移行計画)

## プロジェクト構成

### ドキュメント（この機能）
```
specs/001-next-js-typescript/
├── plan.md              # このファイル (/planコマンド出力)
├── research.md          # フェーズ0出力 (/planコマンド)
├── data-model.md        # フェーズ1出力 (/planコマンド)
├── quickstart.md        # フェーズ1出力 (/planコマンド)
├── contracts/           # フェーズ1出力 (/planコマンド)
└── tasks.md             # フェーズ2出力 (/tasksコマンド - /planでは作成しない)
```

### ソースコード（リポジトリルート）
```
# オプション2: Webアプリケーション（"frontend" + "backend"検出時）
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/
```

**構成決定**: webプロジェクトタイプのためオプション2を採用

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:
   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:
   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:
   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `/scripts/update-agent-context.sh [claude|gemini|copilot]` for your AI assistant
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

## Phase 2: タスク計画アプローチ
*このセクションは/tasksコマンドが実行する内容を説明 - /plan実行時は実行しない*

**タスク生成戦略**:
- `/templates/tasks-template.md`をベースとしてロード
- フェーズ1設計ドキュメントからタスクを生成（contracts, data model, quickstart）
- 各コントラクト → コントラクトテストタスク [P]
- 各エンティティ → モデル作成タスク [P] 
- 各ユーザーストーリー → 統合テストタスク
- テストを通すための実装タスク

**優先順位戦略**:
- TDD順序: 実装前にテスト 
- 依存関係順序: モデル → サービス → UI
- [P]マークは並列実行可能（独立ファイル）

**フェーズ1（PoC）特化タスク**:
1. **TileType enum定義** [P] - 基本タイル分類
2. **FloorMap型定義** [P] - データ構造
3. **Canvas描画ライブラリ** - map-renderer/core.ts
4. **FloorMapCanvasコンポーネント** - React統合
5. **フロア切り替えUI** - FloorSelectorコンポーネント  
6. **APIルート**: /api/floors/{floor} - フロアデータ提供
7. **統合テスト**: フロア表示・切り替えシナリオ
8. **E2Eテスト**: モバイル・レスポンシブ確認
9. **パフォーマンステスト**: 500ms以下の切り替え時間

**推定出力**: フェーズ1のみで15-20個の番号付き順序タスク

**重要**: このフェーズは/tasksコマンドで実行、/planでは実行しない

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*このチェックリストは実行フロー中に更新*

**フェーズステータス**:
- [x] フェーズ0: リサーチ完了 (/planコマンド)
- [x] フェーズ1: 設計完了 (/planコマンド)
- [x] フェーズ2: タスク計画完了 (/planコマンド - アプローチ説明のみ)
- [ ] フェーズ3: タスク生成 (/tasksコマンド)
- [ ] フェーズ4: 実装完了
- [ ] フェーズ5: 検証通過

**ゲートステータス**:
- [x] 初期Constitution Check: PASS
- [x] 設計後Constitution Check: PASS
- [x] すべてのNEEDS CLARIFICATION解決済み
- [ ] 複雑性逸脱の文書化（該当なし）

---
*Constitution v2.1.1 に基づく - `/memory/constitution.md`を参照*
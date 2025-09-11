# Tasks: 文化祭校内フロアマップナビゲーションシステム

**入力**: `/specs/001-next-js-typescript/` の設計ドキュメント群
**前提条件**: plan.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

## 実行フロー (メイン)
```
1. フィーチャーディレクトリからplan.mdを読み込み ✅
   → 技術スタック: Next.js 14, React 18, TypeScript 5.x, Tailwind CSS, Canvas API
   → 構成: 単一Next.jsプロジェクト（フロントエンド重視、APIルート使用）
2. 設計ドキュメントを読み込み ✅:
   → data-model.md: Classroom, FloorMap, NavigationPoint, Route, Event エンティティ
   → contracts/: api-spec.md (5つのエンドポイント)
   → quickstart.md: フェーズ1 PoC シナリオ
3. カテゴリ別にタスク生成 ✅:
   → セットアップ: Next.jsプロジェクト、依存関係、TypeScript設定
   → テスト: 契約テスト、統合テスト (TDD必須)
   → コア: モデル、ライブラリ、コンポーネント、APIルート
   → 統合: Canvas描画、検索エンジン、経路計算機
   → 仕上げ: 単体テスト、パフォーマンス、E2Eテスト
4. タスクルール適用 ✅:
   → 異なるファイル/コンポーネント = [P] 並列実行
   → 同一ファイル/APIルート = 順次実行
   → テストは実装前に必須
5. 依存関係検証 ✅
```

## 形式: `[ID] [P?] 説明`
- **[P]**: 並列実行可能（異なるファイル、依存関係なし）
- **ファイルパス**: 全てプロジェクトルートからの相対パス

## フェーズ 3.1: セットアップ
- [x] T001 TypeScript と Tailwind CSS を使用した Next.js 14 プロジェクト構造を作成
- [x] T002 package.json 依存関係を設定（React 18、Canvas API types、Jest、Playwright）
- [x] T003 [P] TypeScript/React 用の ESLint と Prettier 設定をセットアップ
- [x] T004 [P] React Testing Library を使用した Jest テスト環境を設定
- [x] T005 [P] Playwright E2E テスト設定をセットアップ
- [x] T006 plan.md に従ってプロジェクトディレクトリ構造を作成（`src/components/`, `src/lib/`, `src/types/`, `src/data/`）

## フェーズ 3.2: テストファースト（TDD）⚠️ 3.3 より前に必ず完了
**重要: これらのテストは実装前に必ず書かれ、失敗する状態でなければならない**

### 契約テスト（APIエンドポイント）
 [x] T007 [P] GET /api/floors/{floor} の契約テスト `__tests__/contracts/test-floors-api.test.ts` 内
 [x] T008 [P] GET /api/classrooms/search の契約テスト `__tests__/contracts/test-classrooms-search.test.ts` 内
 [x] T009 [P] GET /api/classrooms/{id} の契約テスト `__tests__/contracts/test-classrooms-get.test.ts` 内
 [x] T010 [P] POST /api/routes/calculate の契約テスト `__tests__/contracts/test-routes-calculate.test.ts` 内
 [x] T011 [P] GET /api/events の契約テスト `__tests__/contracts/test-events-api.test.ts` 内

### 統合テスト（コアシナリオ）
 [x] T012 [P] フロアマップ表示の統合テスト `__tests__/integration/test-floor-display.test.ts` 内
 [x] T013 [P] フロア切り替えの統合テスト `__tests__/integration/test-floor-switching.test.ts` 内
 [x] T014 [P] タイル描画の統合テスト `__tests__/integration/test-tile-rendering.test.ts` 内
 [x] T015 [P] 教室検索の統合テスト `__tests__/integration/test-classroom-search.test.ts` 内
 [x] T016 [P] 経路計算の統合テスト `__tests__/integration/test-route-calculation.test.ts` 内

## フェーズ 3.3: データモデルと型定義（テスト失敗後のみ）
 [x] T017 [P] Classroom インターフェース `src/types/classroom.ts` 内
 [x] T018 [P] FloorMap インターフェース `src/types/floor-map.ts` 内
 [x] T019 [P] NavigationPoint インターフェース `src/types/navigation-point.ts` 内
 [x] T020 [P] Route インターフェース `src/types/route.ts` 内
 [x] T021 [P] Event インターフェース `src/types/event.ts` 内
 [x] T022 [P] TileType 列挙型 `src/types/tile-type.ts` 内

## フェーズ 3.4: コアライブラリ（map-renderer、search-engine、route-calculator）
 [x] T023 [P] FloorMapRenderer クラス `src/lib/map-renderer/floor-map-renderer.ts` 内
 [x] T024 [P] TileRenderer ユーティリティ `src/lib/map-renderer/tile-renderer.ts` 内
 [x] T025 [P] CanvasUtils ヘルパー `src/lib/map-renderer/canvas-utils.ts` 内
 [x] T026 [P] SearchEngine クラス `src/lib/search-engine/search-engine.ts` 内
 [x] T027 [P] SearchIndex ユーティリティ `src/lib/search-engine/search-index.ts` 内
 [x] T028 [P] RouteCalculator クラス `src/lib/route-calculator/route-calculator.ts` 内
 [x] T029 [P] PathFinder A*アルゴリズム `src/lib/route-calculator/path-finder.ts` 内

## フェーズ 3.5: React コンポーネント
- [x] T030 [P] FloorMapCanvas コンポーネント `src/components/FloorMapCanvas.tsx` 内
- [x] T031 [P] FloorSelector コンポーネント `src/components/FloorSelector.tsx` 内
- [x] T032 [P] SearchBox コンポーネント `src/components/SearchBox.tsx` 内
- [x] T033 [P] NavigationControls コンポーネント `src/components/NavigationControls.tsx` 内
- [x] T034 メイン App コンポーネント統合 `src/pages/index.tsx` 内

## フェーズ 3.6: API ルート（順次実行 - 共有Next.jsルーティング）
 [x] T035 GET /api/floors/[floor] エンドポイント `src/pages/api/floors/[floor].ts` 内
 [x] T036 GET /api/classrooms/search エンドポイント `src/pages/api/classrooms/search.ts` 内
 [x] T037 GET /api/classrooms/[id] エンドポイント `src/pages/api/classrooms/[id].ts` 内
 [x] T038 POST /api/routes/calculate エンドポイント `src/pages/api/routes/calculate.ts` 内
 [x] T039 GET /api/events エンドポイント `src/pages/api/events.ts` 内

## フェーズ 3.7: テストデータと設定
[x] T040 [P] floor-1.json テストデータ作成 `src/data/floors/floor-1.json` 内
[x] T041 [P] floor-2.json テストデータ作成 `src/data/floors/floor-2.json` 内
[x] T042 [P] floor-3.json テストデータ作成 `src/data/floors/floor-3.json` 内
[x] T043 [P] classrooms.json テストデータ作成 `src/data/classrooms/classrooms.json` 内
[x] T044 [P] navigation-points.json 作成 `src/data/navigation/navigation-points.json` 内

## フェーズ 3.8: 統合と仕上げ
- [ ] T045 FloorMapCanvas の API データ読み込み接続
- [ ] T046 Canvas パフォーマンス最適化実装（オフスクリーン描画、メモ化）
- [ ] T047 エラーハンドリングとローディング状態の追加
- [ ] T048 レスポンシブデザインとモバイルタッチハンドリング実装
- [ ] T049 [P] SearchEngine 単体テスト `__tests__/unit/test-search-engine.test.ts` 内
- [ ] T050 [P] RouteCalculator 単体テスト `__tests__/unit/test-route-calculator.test.ts` 内
- [ ] T051 [P] FloorMapRenderer 単体テスト `__tests__/unit/test-floor-map-renderer.test.ts` 内
- [ ] T052 パフォーマンステスト（フロア切り替え <500ms、初期ロード <3秒）
- [ ] T053 [P] Playwright E2E テスト `__tests__/e2e/test-floor-navigation.spec.ts` 内
- [ ] T054 [P] セットアップと使用方法で README.md を更新

## 依存関係
**重要な依存関係（順序必須）**:
- セットアップ（T001-T006）全ての前に
- テスト（T007-T016）実装前に必ず失敗状態（T017+）
- データモデル（T017-T022）ライブラリ前に（T023-T029）
- ライブラリ（T023-T029）コンポーネント前に（T030-T034）
- コンポーネント（T030-T034）APIルート前に（T035-T039）
- テストデータ（T040-T044）モデルと並列実行可能
- 統合（T045-T048）全コア実装後
- 仕上げ（T049-T054）統合後

**並列グループ（同時実行可能）**:
```
グループ 1（セットアップ）: T003, T004, T005（異なる設定ファイル）
グループ 2（契約テスト）: T007-T011（異なるテストファイル）
グループ 3（統合テスト）: T012-T016（異なるテストファイル）
グループ 4（データモデル）: T017-T022（異なる型ファイル）
グループ 5（ライブラリ）: T023-T029（異なるlibモジュール）
グループ 6（コンポーネント）: T030-T033（異なるコンポーネントファイル）
グループ 7（テストデータ）: T040-T044（異なるJSONファイル）
グループ 8（単体テスト）: T049-T051（異なるテストファイル）
グループ 9（最終仕上げ）: T053, T054（E2E + ドキュメント）
```

## 並列実行例
```bash
# フェーズ 3.2 契約テスト（全て同時実行可能）:
タスク: "GET /api/floors/{floor} の契約テスト __tests__/contracts/test-floors-api.test.ts 内"
タスク: "GET /api/classrooms/search の契約テスト __tests__/contracts/test-classrooms-search.test.ts 内"
タスク: "GET /api/classrooms/{id} の契約テスト __tests__/contracts/test-classrooms-get.test.ts 内"
タスク: "POST /api/routes/calculate の契約テスト __tests__/contracts/test-routes-calculate.test.ts 内"
タスク: "GET /api/events の契約テスト __tests__/contracts/test-events-api.test.ts 内"

# フェーズ 3.4 ライブラリ（全て独立したモジュール）:
タスク: "FloorMapRenderer クラス src/lib/map-renderer/floor-map-renderer.ts 内"
タスク: "TileRenderer ユーティリティ src/lib/map-renderer/tile-renderer.ts 内"
タスク: "SearchEngine クラス src/lib/search-engine/search-engine.ts 内"
タスク: "RouteCalculator クラス src/lib/route-calculator/route-calculator.ts 内"
```

## 注意事項
- **TDD強制**: 全テスト（T007-T016）は実装開始前に必ず失敗状態でなければならない
- **[P] タスク**: 異なるファイル、共有依存関係なし、並列実行可能
- **順次タスク**: APIルートはNext.jsルーティングを共有、コンポーネントは状態を共有する可能性
- **フェーズ1 PoC重点**: T001-T034でフロア表示とフロア切り替え要件をカバー
- **憲法遵守**: テストファースト、ライブラリベースアーキテクチャ、シンプルパターン

## 適用されたタスク生成ルール
1. **契約から（api-spec.md）**: 各エンドポイント → 契約テスト（T007-T011）+ 実装（T035-T039）
2. **データモデルから**: 各エンティティ → インターフェース（T017-T022）+ 関連ライブラリコード
3. **クイックスタートシナリオから**: フロア表示 → 統合テスト（T012-T016）
4. **TDD順序**: 全テストが実装前
5. **ライブラリアーキテクチャ**: 独立libモジュール（map-renderer、search-engine、route-calculator）
6. **依存関係**: 型 → ライブラリ → コンポーネント → APIルート → 統合

## 検証チェックリスト ✅
- [x] 全契約に対応するテストあり（T007-T011 → T035-T039）
- [x] 全エンティティにモデルタスクあり（Classroom、FloorMap等 → T017-T022）
- [x] 全テストが実装前（T007-T016がT017+より前）
- [x] 並列タスクは真に独立（異なるファイル、共有状態なし）
- [x] 各タスクで正確なファイルパス指定
- [x] [P]タスクが他の[P]タスクと同じファイルを変更しない
- [x] クイックスタートシナリオが統合テストでカバーされる
- [x] 憲法要件遵守（TDD、ライブラリ、簡潔性）

# GitHub Copilot 開発指示 - フロアマップナビゲーションシステム

## プロジェクト概要

文化祭来場者向けの校内フロアマップナビゲーションシステム。Next.js/TypeScriptによるWebアプリケーション。タイルベースのフロア表示から段階的に機能を追加。

## 技術スタック

- **Frontend**: Next.js 14, React 18, TypeScript 5.x
- **UI**: Tailwind CSS, Canvas API
- **State**: React Context/useState（軽量）
- **Testing**: Jest, React Testing Library, Playwright
- **Data**: JSON files → 将来DB移行
- **Deployment**: Vercel推奨

## アーキテクチャ原則

### ライブラリファースト
各機能は独立したライブラリとして実装：
- `lib/map-renderer`: フロア表示・描画
- `lib/search-engine`: 教室検索・インデックス  
- `lib/route-calculator`: 経路計算・A*アルゴリズム

### TDD必須
1. **RED**: テストを書いて失敗させる
2. **GREEN**: 最小限の実装でテストを通す
3. **REFACTOR**: コードを改善
4. **テスト順序**: Contract → Integration → E2E → Unit

### 単純性重視
- Repository/UoWパターン不使用
- フレームワーク機能直接使用
- 過度の抽象化回避

## フェーズ別開発計画

### フェーズ1（現在）: フロア表示PoC
**優先度**: 最高
**ゴール**: タイルベースフロアマップ表示・フロア切り替え

**実装対象**:
```typescript
// lib/map-renderer/types.ts
interface FloorMap {
  floor: number;
  width: number;
  height: number;
  tiles: number[][];
  // ...
}

// components/FloorMapCanvas.tsx
const FloorMapCanvas: React.FC<{floor: number}> = ({floor}) => {
  // Canvas APIでタイル描画
  // 0=通路, 1=壁/教室, 2=入口, 3=エレベーター/階段
}
```

**テスト例**:
```typescript
// __tests__/map-renderer.test.ts
describe('FloorMapRenderer', () => {
  it('should render tiles correctly', () => {
    // REDフェーズ: 失敗するテスト
    const map = {floor: 1, tiles: [[0,1,2,3]]};
    const result = renderFloorMap(map);
    expect(result.getContext()).toBeDefined();
  });
});
```

### フェーズ2: 検索機能
**ライブラリ**: `lib/search-engine`
**依存**: Fuse.js（ファジー検索）
**機能**: 教室番号・名前検索、全角半角正規化

### フェーズ3: ルート機能  
**ライブラリ**: `lib/route-calculator`
**アルゴリズム**: A*
**機能**: フロア間経路計算、アクセシビリティ対応

### フェーズ4: イベント機能
**機能**: イベント検索・表示、教室タップ情報

## コーディング規約

### TypeScript
```typescript
// ✅ 良い例
interface FloorMap {
  floor: number;
  tiles: TileType[][];
}

enum TileType {
  CORRIDOR = 0,
  WALL_ROOM = 1,
  ENTRANCE = 2,
  NAVIGATION = 3
}

// ❌ 悪い例
const floorData: any = {...}; // any禁止
```

### React Components
```typescript
// ✅ 関数コンポーネント + TypeScript
interface FloorSelectorProps {
  currentFloor: number;
  onFloorChange: (floor: number) => void;
}

const FloorSelector: React.FC<FloorSelectorProps> = ({
  currentFloor,
  onFloorChange
}) => {
  // 実装
};

// ❌ クラスコンポーネント、PropTypes使用禁止
```

### ファイル構成
```
src/
├── components/          # Reactコンポーネント
│   ├── FloorMapCanvas.tsx
│   ├── FloorSelector.tsx
│   └── SearchBox.tsx
├── lib/                 # ライブラリ（ビジネスロジック）
│   ├── map-renderer/
│   ├── search-engine/
│   └── route-calculator/
├── pages/api/           # Next.js APIルート
├── types/               # 共通型定義
└── data/               # JSON データファイル
```

### テスト構成
```
__tests__/
├── components/         # コンポーネントテスト
├── lib/               # ライブラリテスト  
├── integration/       # 統合テスト
└── e2e/              # E2Eテスト（Playwright）
```

## パフォーマンス要件

### 必達目標
- 初期ロード: < 3秒
- フロア切り替え: < 500ms
- 検索応答: < 300ms
- 同時ユーザー: 3000人

### 最適化手法
```typescript
// Canvas最適化
const canvas = useRef<HTMLCanvasElement>(null);
const offscreenCanvas = useMemo(() => 
  new OffscreenCanvas(width, height), [width, height]);

// メモ化
const memoizedTileRenderer = useMemo(() => 
  createTileRenderer(tileConfig), [tileConfig]);
```

## データ構造例

### フロアマップJSON
```json
{
  "floor": 1,
  "width": 100,
  "height": 80,
  "tiles": [[0,1,1,2,0], [0,0,1,1,0]],
  "boundaries": [
    {
      "classroomId": "N101",
      "corners": [{"x": 10, "y": 20}, {"x": 15, "y": 25}]
    }
  ],
  "navigationPoints": [
    {
      "id": "elevator-1",
      "type": "elevator",
      "position": {"x": 50, "y": 40},
      "accessible": true
    }
  ]
}
```

## エラーハンドリング

### API エラー
```typescript
// 統一エラー形式
interface ApiError {
  error: string;
  code: string;
  details?: Record<string, any>;
}

// エラーハンドリング例
const handleFloorLoad = async (floor: number) => {
  try {
    const response = await fetch(`/api/floors/${floor}`);
    if (!response.ok) {
      throw new Error(`Floor ${floor} not found`);
    }
    return response.json();
  } catch (error) {
    console.error('Floor load error:', error);
    // ユーザーフレンドリーなエラー表示
  }
};
```

## 最近の変更履歴

1. **2025-09-10**: 仕様書完成、段階的開発計画確定
2. **2025-09-10**: 実装計画・データモデル設計完了
3. **2025-09-10**: フェーズ1 PoC 開始準備完了

## 開発時の注意点

### Canvas描画
- ブラウザ互換性確認（Safari含む）
- Retinaディスプレイ対応（devicePixelRatio）
- メモリリーク防止（不要Canvas削除）

### モバイル対応
- タッチイベント実装
- ビューポート設定
- パフォーマンス（60fps維持）

### アクセシビリティ
- キーボードナビゲーション
- スクリーンリーダー対応
- 高コントラストモード

## Git使用方針

### ブランチ戦略
- `001-next-js-typescript`: フィーチャーブランチ
- コミット順序: テスト → 実装

### コミットメッセージ
```
feat: フロアマップCanvas描画機能を実装

- TileType enumによるタイル分類
- Canvas APIによる効率的描画
- レスポンシブ対応とモバイル最適化
```

この指示に従って、TDD原則を厳守しながら段階的に開発を進めてください。

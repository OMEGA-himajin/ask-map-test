# データモデル: フロアマップナビゲーションシステム

## エンティティ定義

### Classroom (教室)
```typescript
interface Classroom {
  id: string;           // 一意識別子 "N103", "machining-lab"
  number?: string;      // 教室番号 "N103"
  name: string;         // 教室名 "機械加工実習室", "1年1組"
  floor: number;        // 階層 1, 2, 3, 4
  bounds: {
    topLeft: {          // 左上角座標（タイル座標系）
      x: number;        // 列（col）
      y: number;        // 行（row）
    };
    bottomRight: {      // 右下角座標（タイル座標系）
      x: number;        // 列（col）
      y: number;        // 行（row） 
    };
  };
  entrance: {
    x: number;          // 入口タイル座標X（列）
    y: number;          // 入口タイル座標Y（行）
  };
  accessible: boolean;  // アクセス可能フラグ
  searchTerms: string[]; // 検索用語配列（略称含む）
}
```

**バリデーションルール**:
- id: 必須、一意
- name: 必須、最大50文字
- floor: 1-4の範囲
- bounds: topLeft < bottomRight (x, y両方)
- entrance: FloorMap.tiles[entrance.y][entrance.x] === TileType.ENTRANCE (=2)
- entrance: bounds境界上または隣接位置
- searchTerms: 大文字小文字・全角半角正規化済み

### FloorMap (フロアマップ)
```typescript
interface FloorMap {
  floor: number;        // 階層番号
  width: number;        // マップ幅（タイル数）
  height: number;       // マップ高さ（タイル数）
  tiles: number[][];    // 2次元タイル配列
  metadata: {
    scale: number;      // 1タイル=現実何メートル
    origin: {           // 座標原点（建物基準点）
      x: number;
      y: number;
    };
  };
  navigationPoints: NavigationPoint[]; // 移動ポイント
}

// タイル配列の座標系: tiles[row][col] = tiles[y][x]
// row = Y軸（上から下）, col = X軸（左から右）

// タイルタイプ定義
enum TileType {
  CORRIDOR = 0,     // 通路
  WALL_ROOM = 1,    // 壁・教室内部
  ENTRANCE = 2,     // 教室入口
  NAVIGATION = 3    // エレベーター・階段
}
```

### ※ RoomBoundary (削除)
`Classroom`に`bounds`プロパティが追加されたため、独立したRoomBoundaryエンティティは不要になりました。

### NavigationPoint (ナビゲーションポイント)
```typescript
interface NavigationPoint {
  id: string;           // 一意識別子
  type: 'elevator' | 'stairs'; // タイプ
  position: {
    x: number;
    y: number;
  };
  floors: number[];     // 接続階層
  accessible: boolean;  // 車椅子対応
  label: string;        // 表示ラベル
}
```

### Route (経路)
```typescript
interface Route {
  id: string;           // 一意識別子
  origin: string;       // 出発地教室ID
  destination: string;  // 目的地教室ID
  segments: RouteSegment[]; // 経路セグメント
  totalDistance: number; // 総距離（メートル）
  estimatedTime: number; // 推定時間（分）
  accessibilityCompliant: boolean; // アクセシビリティ対応
}

interface RouteSegment {
  floor: number;        // このセグメントの階層
  path: Array<{         // 経路座標配列
    x: number;
    y: number;
  }>;
  instructions?: string; // ナビゲーション指示
  navigationPoint?: string; // 使用ナビゲーションポイントID
}
```

### Event (イベント - フェーズ4)
```typescript
interface Event {
  id: string;           // 一意識別子
  name: string;         // イベント名
  classroomId: string;  // 開催教室ID
  schedule: {
    start: string;      // 開始時刻 ISO 8601
    end: string;        // 終了時刻 ISO 8601
  };
  description?: string; // 説明
  organizer?: string;   // 主催者
  category?: string;    // カテゴリ
}
```

## 状態遷移

### 検索状態
```
初期状態 → 入力中 → 検索実行 → 結果表示
         ↓
       候補表示 → 選択 → 確定
```

### ルート計算状態
```
未選択 → 出発地選択 → 目的地選択 → 計算中 → 表示中
       ↓              ↓
     確定済み ←→ 確定済み → オプション設定 → 再計算
```

### フロア表示状態
```
ロード中 → 表示中 → 切り替え中 → 表示中
          ↓        ↓
        エラー    新フロア表示
```

## データ関係

```
FloorMap 1 ----* Classroom (floor外部キー)
FloorMap 1 ----* NavigationPoint (floors配列)
Classroom 1 ----* Event (classroomId外部キー)
Route * ----2 Classroom (origin, destination)
Route 1 ----* RouteSegment
RouteSegment * ----1 NavigationPoint (optional)
```

## インデックス設計

**検索パフォーマンス用**:
- Classroom.searchTerms: 転置インデックス
- Classroom.floor: 階層別インデックス
- Event.classroomId: 教室別イベント検索

**ルート計算用**:
- NavigationPoint.floors: 階層間移動検索
- Classroom.entrance: 入口座標による空間インデックス

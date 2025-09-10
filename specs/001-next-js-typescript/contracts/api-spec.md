# API Contracts - フロアマップナビゲーションシステム

## RESTful API エンドポイント

### 1. フロアマップデータ取得

**エンドポイント**: `GET /api/floors/{floor}`

**レスポンス**:
```json
{
  "floor": 3,
  "width": 100,
  "height": 80,
  "tiles": [[0,1,1,2,...], [0,0,1,1,...], ...],
  "metadata": {
    "scale": 0.5,
    "origin": {"x": 0, "y": 0}
  },
  "boundaries": [
    {
      "classroomId": "N301",
      "corners": [{"x": 10, "y": 20}, {"x": 15, "y": 25}],
      "label": {"x": 12, "y": 22, "text": "N301"}
    }
  ],
  "navigationPoints": [
    {
      "id": "elevator-1",
      "type": "elevator",
      "position": {"x": 50, "y": 40},
      "floors": [1,2,3,4],
      "accessible": true,
      "label": "エレベーター"
    }
  ]
}
```

**エラーレスポンス**:
```json
{
  "error": "Floor not found",
  "code": "FLOOR_NOT_FOUND"
}
```

### 2. 教室検索

**エンドポイント**: `GET /api/classrooms/search?q={query}&floor={floor?}`

**レスポンス**:
```json
{
  "results": [
    {
      "id": "N103",
      "number": "N103",
      "name": "機械加工実習室",
      "floor": 1,
      "coordinates": {"x": 25, "y": 30},
      "entrance": {"x": 25, "y": 28, "direction": "north"},
      "accessible": true,
      "matchScore": 0.95
    }
  ],
  "total": 1,
  "query": "機械"
}
```

### 3. 教室詳細取得

**エンドポイント**: `GET /api/classrooms/{id}`

**レスポンス**:
```json
{
  "id": "N103",
  "number": "N103", 
  "name": "機械加工実習室",
  "floor": 1,
  "coordinates": {"x": 25, "y": 30},
  "entrance": {"x": 25, "y": 28, "direction": "north"},
  "accessible": true,
  "searchTerms": ["N103", "機械加工実習室", "機械", "実習室"]
}
```

### 4. 経路計算

**エンドポイント**: `POST /api/routes/calculate`

**リクエスト**:
```json
{
  "origin": "N101",
  "destination": "S301", 
  "options": {
    "accessibilityRequired": false,
    "avoidStairs": false
  }
}
```

**レスポンス**:
```json
{
  "id": "route-123",
  "origin": "N101",
  "destination": "S301",
  "segments": [
    {
      "floor": 1,
      "path": [{"x": 20, "y": 25}, {"x": 25, "y": 25}, {"x": 30, "y": 25}],
      "instructions": "N101から廊下を東へ進む",
      "navigationPoint": null
    },
    {
      "floor": 1,
      "path": [{"x": 30, "y": 25}, {"x": 35, "y": 25}],
      "instructions": "エレベーターで3階へ",
      "navigationPoint": "elevator-1"
    },
    {
      "floor": 3,
      "path": [{"x": 35, "y": 25}, {"x": 40, "y": 30}],
      "instructions": "エレベーターから西へ進みS301へ",
      "navigationPoint": null
    }
  ],
  "totalDistance": 45.5,
  "estimatedTime": 3,
  "accessibilityCompliant": true
}
```

### 5. イベント検索 (フェーズ4)

**エンドポイント**: `GET /api/events/search?q={query}&classroom={id?}`

**レスポンス**:
```json
{
  "results": [
    {
      "id": "event-1",
      "name": "機械工作展示",
      "classroomId": "N103",
      "schedule": {
        "start": "2025-09-15T09:00:00Z",
        "end": "2025-09-15T17:00:00Z"
      },
      "description": "工業科による機械工作作品展示",
      "organizer": "工業科3年",
      "category": "展示"
    }
  ],
  "total": 1
}
```

## エラーハンドリング

**共通エラーフォーマット**:
```json
{
  "error": "エラーメッセージ",
  "code": "ERROR_CODE",
  "details": {
    "field": "問題のあるフィールド",
    "value": "問題のある値"
  }
}
```

**エラーコード一覧**:
- `FLOOR_NOT_FOUND`: 指定階層が存在しない
- `CLASSROOM_NOT_FOUND`: 指定教室が存在しない  
- `INVALID_QUERY`: 検索クエリが無効
- `ROUTE_NOT_CALCULABLE`: 経路計算不可
- `VALIDATION_ERROR`: 入力値検証エラー
- `INTERNAL_ERROR`: 内部サーバーエラー

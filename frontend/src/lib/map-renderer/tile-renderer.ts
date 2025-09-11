import { TileType } from '../../types/tile-type';

export function renderTile(ctx: CanvasRenderingContext2D, x: number, y: number, type: TileType) {
  switch (type) {
    case TileType.CORRIDOR:
      ctx.fillStyle = '#f0f0f0';
      break;
    case TileType.WALL_ROOM:
      ctx.fillStyle = '#333';
      break;
    case TileType.ENTRANCE:
      ctx.fillStyle = '#4caf50';
      break;
    case TileType.NAVIGATION:
      ctx.fillStyle = '#2196f3';
      break;
    default:
      ctx.fillStyle = '#fff';
  }
  ctx.fillRect(x * 8, y * 8, 8, 8);
}

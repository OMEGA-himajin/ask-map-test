import { FloorMap } from '../../types/floor-map';
import { TileType } from '../../types/tile-type';

export class FloorMapRenderer {
  constructor(private map: FloorMap) {}

  render(ctx: CanvasRenderingContext2D) {
    for (let y = 0; y < this.map.height; y++) {
      for (let x = 0; x < this.map.width; x++) {
        const tile = this.map.tiles[y][x];
        switch (tile) {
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
    }
  }
}

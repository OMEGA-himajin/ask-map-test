export class RouteCalculator {
  calculateRoute(from: { x: number; y: number }, to: { x: number; y: number }) {
    // ダミー: 直線経路
    return [{ x: from.x, y: from.y }, { x: to.x, y: to.y }];
  }
}

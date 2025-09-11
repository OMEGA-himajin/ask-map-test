export interface NavigationPoint {
  id: string;
  type: 'elevator' | 'stairs' | 'entrance';
  position: { x: number; y: number };
  accessible: boolean;
}

export interface Route {
  from: { x: number; y: number };
  to: { x: number; y: number };
  path: { x: number; y: number }[];
  accessible: boolean;
}

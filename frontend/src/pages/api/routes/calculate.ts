import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // ダミー: 経路計算
  res.status(200).json({ route: [{ x: 0, y: 0 }, { x: 10, y: 10 }] });
}

import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { floor } = req.query;
  // ダミーデータ
  if (floor === '1') {
    res.status(200).json({ floor: 1, width: 100, height: 80, tiles: [[0,1,2,3],[0,0,1,1]] });
  } else {
    res.status(404).json({ error: 'Floor not found' });
  }
}

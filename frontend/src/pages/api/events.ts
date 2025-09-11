import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // ダミー: イベント一覧
  res.status(200).json({ events: [] });
}

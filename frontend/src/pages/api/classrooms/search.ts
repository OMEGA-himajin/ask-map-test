import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query;
  // ダミー: 検索結果
  res.status(200).json({ results: [] });
}

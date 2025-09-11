import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  // ダミー: 教室情報
  if (id === 'N101') {
    res.status(200).json({ id: 'N101', name: '物理教室', floor: 1 });
  } else {
    res.status(404).json({ error: 'Classroom not found' });
  }
}

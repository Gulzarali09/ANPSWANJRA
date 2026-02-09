import { aiReply } from '../services/aiService.js';

export const askAi = async (req, res) => {
  const { prompt } = req.body;
  const response = await aiReply(prompt || 'school analytics');
  res.json(response);
};

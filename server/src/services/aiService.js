export const aiReply = async (prompt) => {
  return {
    summary: `AI insight generated for: ${prompt.slice(0, 60)}`,
    recommendations: ['Focus on attendance consistency', 'Offer parent counseling reminder', 'Prioritize weak subject practice'],
  };
};

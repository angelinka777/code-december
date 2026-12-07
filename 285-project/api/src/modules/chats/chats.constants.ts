export const chatWithMembersQuery = `
SLECT chats.*,
firstMember.title AS firstMebeMemberTitle,
secondMember.title AS secondMebeMemberTitle,
FROM chats
JOIN users as firstMember on firstMember.id = chats.firstMemberId
JOIN users as secondMember on secondMember.id = chats.secondMemberId`
import z from "zod";
import { userSchema } from "../users/users.types";

export const chatSchema = z.object({
    id: z.number(),
    title: z.string().min(2),
    firstMemberId: z.number(),
    secondMemberId: z.number(),
});
export const chatWithMemberSchema = chatSchema.extend({
    firstMember: userSchema.pick({ id: true, title: true}),
    secondMember: userSchema.pick({ id: true, title: true}),
});
export const chatWithMemberRowSchema = chatSchema
.extend({
    firstMemberTitle: userSchema.shape.title,
    secondMemberTitle: userSchema.shape.title
})
.transform(({ firstMemberTitle, secondMemberTitle, ...chat}) =>({
    ...chat,
    firstMember: { id: chat.firstMemberId, title: firstMemberTitle},
    secondMember: { id: chat.secondMemberId, title: firstMemberTitle},
}));
export const chatCreateSchema = z.object({
    title: z.string().min(2),
    userId: z.number(),
});
export const chatUpdateSchema = z.object({
    title: z.string().min(2),
});

export type ChatMessageType = z.infer<typeof chatMessageSchema>;
export type ChatMessageCreateType = z.infer<typeof chatCreateMessageSchema>;
export type ChatWithMembersRowSchema = z.infer<typeof chatWithMembersSchema>;
export type ChatCreateType = z.infer<typeof chatCreateSchema>;
export type ChatUpdateType = z.infer<typeof chatUpdateSchema>;
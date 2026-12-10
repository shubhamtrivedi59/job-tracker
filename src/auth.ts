import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github";
import { upsertGithubUser } from "@/features/auth/data";

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers:[GitHub],
    callbacks:{
        async jwt({token, account, user}) {
            if(account?.provider === 'github') {
                const dbUser = await upsertGithubUser({
                    githubId: account.providerAccountId,
                    name: user.name,
                    email: user.email,
                    image: user.image
                });
                token.userId = dbUser.id;
            }
            return token;
        },

        session({ session, token  }) {
            session.user.id = token.userId as string;
            return session;
        }
    }
});
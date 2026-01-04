import { NextAuthOptions } from "next-auth";
import DiscordProvider from "next-auth/providers/discord";
import { query } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  providers: [
    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ profile }: any) {
      const result = await query('SELECT discord_id FROM users WHERE discord_id = $1', [profile.id]);
      return (result.rowCount ?? 0) > 0;
    },
    async jwt({ token, profile }: any) {
      if (profile) {
        try {
          await query(
            `UPDATE users 
             SET image = $1, 
                 name = COALESCE(name, $2) 
             WHERE discord_id = $3`,
            [profile.image_url || profile.avatar, profile.username, profile.id]
          );

          const result = await query('SELECT id, role, name FROM users WHERE discord_id = $1', [profile.id]);
          
          if (result.rows.length > 0) {
            token.role = result.rows[0].role;
            token.userId = result.rows[0].id;
            token.name = result.rows[0].name;
          }
        } catch (error) {
          console.error("JWT update error:", error);
        }
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.role = token.role;
        session.user.id = token.userId;
        session.user.name = token.name; 
      }
      return session;
    }
  }
};
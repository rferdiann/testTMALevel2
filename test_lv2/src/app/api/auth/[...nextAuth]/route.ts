import NextAuth from "next-auth";
import NextAuthOptions from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";

function toFormData(obj: { [key: string]: string }) {
  const formBody = [];
  for (const property in obj) {
    const encodedKey = encodeURIComponent(property);
    const encodedValue = encodeURIComponent(obj[property] ?? '');
    formBody.push(`${encodedKey}=${encodedValue}`);
  }
  return formBody.join("&");
}

export const authOptions : NextAuthOptions = {
  
  providers: [
    // GitHubProvider({
    //   clientId: process.env.GITHUB_ID ?? "",
    //   clientSecret: process.env.GITHUB_SECRET ?? "",
    // }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email", placeholder: "jsmith", value: "administrator" },
        password: { label: "Password", type: "password", value: "admin" },
      },
      
      async authorize(credentials, req) {
        // Include hidden values here
        const data = {
          email: String(credentials.email ?? ''),
          password: String(credentials.password ?? ''),
        };
        const formData = toFormData(data);
        try {
          const res = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
            method: 'POST',
            body: formData,
            headers: { 
              "Content-Type": "application/x-www-form-urlencoded",
            }
          });
      
          const resData = await res.json();
          if (res.ok && resData && resData.data) {
            return resData.data;
          } else {
            console.error('Authorization failed:', resData);
            return null;
          }
        } catch (error) {
          console.error('Authorization error:', error);
          return null;
        }
      }
    })
  ],
  pages: {
    signIn: '/login'
  },
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }: { token: any, user?: any }) {
      return { ...token, ...user };
    },
    async session ({ session, token, user }: { session: any, token: any, user?: any }) {
      session.user = token as any ;
      return session;
    }
  }
  
};

export const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
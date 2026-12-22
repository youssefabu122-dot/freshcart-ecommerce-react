"use server"

import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {

    // NextAuth adds the "__Secure-" prefix to this cookie on HTTPS.
    const store = await cookies()
    const x = (store.get("__Secure-next-auth.session-token") ?? store.get("next-auth.session-token"))?.value

    const token = await decode({
        token: x,
        secret: process.env.AUTH_SECRET!
    })

    return token?.token
}

import { redirect } from "next/navigation"

import { verifyUser } from "@/actions/auth"
import { verifySession } from "@/lib/dal"

const VerifyAccountPage = async ({ searchParams }: any) => {
    const id = searchParams.id
    const response = await verifyUser(id)

    if (response?.user) {
        const session = await verifySession()
        session?.isAuth ? redirect('/profile/onboard') : redirect('/login')

    }

    return (
        <>
           {response?.error ? (
            <div>{response.error}</div>
           ) : (
            <div>Your account has been verified!</div>
           )}
        </>
    )
}

export default VerifyAccountPage
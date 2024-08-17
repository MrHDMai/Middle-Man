'use client'

import { useSearchParams, useRouter } from "next/navigation"

export default function VerificationLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    const params = useSearchParams()
    const router = useRouter()
    
    if (!params.get('id')) {
        router.replace('/')
    }
    return (
        <div>{children}</div>
    )
}
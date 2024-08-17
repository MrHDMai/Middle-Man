'use server'

import { cache } from 'react'
 
import { cookies } from 'next/headers'
import { decrypt } from '@/lib/session'

import User from '@/models/user'
import { connectDB } from '@/lib/db'
 
export const verifySession = cache(async () => {
  const cookie = cookies().get('session')?.value
  const session = await decrypt(cookie)
 
  if (!session?.userId) {
    return null
  }
 
  return { isAuth: true, userId: session.userId }
})

export const getUser = cache(async () => {
    const session = await verifySession()
    if (!session?.userId) return null

    try {
      await connectDB()

      const resp = await User.find({
        _id: session.userId
      })

      const user = resp[0]

      console.log('reached database')
      
      return JSON.stringify(user)
    } catch (error) {
      console.log(error)
      console.log('Failed to fetch user')
      return null
    }
  })
'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LeftBracketIcon, RightBracketIcon } from '@/components/atoms/icons'
import { Avatar } from '@/components/atoms/avatar'
import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/dropdown-menu'
import { useAuth } from '@/features/providers/auth'
import useWindowWidth from '@/hooks/use-window-width'
import { twMerge } from 'tailwind-merge'

const UserButton = () => {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout, isLoading } = useAuth()
  const width = useWindowWidth()

  async function handleLogout() {
    try {
      await logout()
      router.push('/')
    } catch (error) {
      console.log(error)
    }
  }

  if (isLoading) {
    return <div className="w-[150px]"></div>
  }

  if (!user) {
    return (
      <Link href={'/login'} className=" items-center gap-0.5 flex">
        <p className="text-center text-[20px] font-bold text-color-1">log</p>
        <LeftBracketIcon className="h-6 w-2" fill="rgb(var(--color-1))" strokeWidth={2} />
        <p className="text-center text-[20px] font-bold text-color-13">in</p>
        <RightBracketIcon className="h-6 w-2" fill="rgb(var(--color-1))" strokeWidth={2} />
      </Link>
    )
  }
  if (pathname === '/' && user) {
    return (
      <Link href="/garden-test-screen" className="flex items-center gap-0.5">
        <LeftBracketIcon className="h-6 w-2" fill="rgb(var(--color-1))" strokeWidth={2} />
        <p className="text-[20px] font-bold text-color-13 text-center">Dashboard Go to</p>
        <RightBracketIcon className="h-6 w-2" fill="rgb(var(--color-1))" strokeWidth={2} />
      </Link>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center gap-[9px] cursor-pointer">
          <p
            className={twMerge(
              'w-[120px] text-color-1 font-bold text-lg leading-[100%] truncate',
              width > 1244 ? 'block' : 'hidden',
            )}
          >
            {user.username || 'Jacqueline'}
          </p>
          <Avatar
            src={user?.avatar?.url ?? '/assets/home/avatar.png'}
            polygon={RegularPolygon}
            sides={8}
            stroke="rgb(var(--color-1))"
            strokeWidth={2}
            className="h-[40px] w-[40px]"
          />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="border-0 px-4 py-2 bg-color-2">
        <DropdownMenuItem>
          <button onClick={handleLogout} className="font-bold text-lg leading-[100%]">
            Logout
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserButton

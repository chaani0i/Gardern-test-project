'use client'

import { useState } from 'react'
import { LeftBracketIcon, RightBracketIcon } from '@/components/atoms/icons'
import { CATEGORY_LIST } from '@/utils/constant'

const CategorySidebar = () => {
  const [selectedIndex, setSelectedIndex] = useState(2)

  return (
    <div className="flex bg-[#4b3760] flex-col justify-center items-center">
      {CATEGORY_LIST.map((item, index) => {
        const isSelected = index === selectedIndex
        const backgroundColor = isSelected
          ? '#825FA3'
          : item.bgColor === 'bg-transparent'
            ? 'transparent'
            : item.bgColor.replace('bg-[', '').replace(']', '')

        return (
          <div
            key={index}
            onClick={() => setSelectedIndex(index)}
            className="py-2 pl-2 flex items-center w-[250px] h-[70px] font-bold text-sm text-white cursor-pointer"
            style={{ backgroundColor }}
          >
            <LeftBracketIcon className="h-4 w-3" fill="rgb(var(--color-1))" strokeWidth={2} />
            <p className="text-[14px] ml-1 font-black leading-none">inner</p>
            <RightBracketIcon className="h-4 w-3" fill="rgb(var(--color-1))" strokeWidth={2} />
            <p className="text-white text-[14px] ml-1">{item.label}</p>
          </div>
        )
      })}
    </div>
  )
}

export default CategorySidebar

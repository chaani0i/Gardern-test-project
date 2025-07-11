'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Tooltip } from '@/components/atoms/tooltip'

export interface MenuItem {
  label: string
  icon: string
}

interface CustomDropdownProps {
  menuItems: MenuItem[]
  activeItemLabel: string
  triggerComponent: React.ComponentType<any>
  triggerProps: Record<string, any>
  tooltipContent?: string
  onOpenChange?: (open: boolean) => void
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  menuItems,
  activeItemLabel,
  triggerComponent: Trigger,
  triggerProps,
  tooltipContent,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleToggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    onOpenChange?.(newState)
  }

  const handleSelect = () => {
    setIsOpen(false)
    onOpenChange?.(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        onOpenChange?.(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onOpenChange])

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={handleToggle}>
        {tooltipContent ? (
          <Tooltip className="bg-color-1 text-black font-extrabold" content={tooltipContent}>
            <Trigger {...triggerProps} />
          </Tooltip>
        ) : (
          <Trigger {...triggerProps} />
        )}
      </div>

      {isOpen && (
        <ul className="absolute bottom-16 -right-4 w-[150px] mt-2 bg-[#5A2761] text-white border rounded-lg shadow-md max-h-[250px] overflow-y-auto z-50">
          {menuItems.map((item, idx) => (
            <li
              key={idx}
              className={`px-4 py-2 cursor-pointer flex items-center gap-2 rounded-md transition-colors duration-150 ease-in-out
                ${
                  activeItemLabel === item.label
                    ? 'bg-[#231430] text-white'
                    : 'bg-transparent text-[#F5C1D8] hover:bg-[#231430] hover:text-white'
                }
              `}
              onMouseDown={handleSelect}
            >
              <img src={item.icon} alt={item.label} className="w-5 h-5 object-contain" />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CustomDropdown

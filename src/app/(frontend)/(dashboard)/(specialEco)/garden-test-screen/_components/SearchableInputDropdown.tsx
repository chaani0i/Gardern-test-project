'use client'

import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/atoms/input'
import { Rectagon } from '@/components/atoms/polygon/rectagon'
import { CATEGORY_LIST } from '@/utils/constant'

const SearchableInputDropdown = () => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  const handleFocus = () => {
    setIsFocused(true)
  }

  const handleItemMouseDown = (label: string) => {
    setQuery(label)
    setIsFocused(false)
  }

  const filteredData = CATEGORY_LIST.filter((item) =>
    item?.label.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div ref={containerRef} className="flex w-[380px] relative justify-around">
      <div className="relative">
        <Input
          placeholder="| Search"
          value={query}
          onChange={handleChange}
          onFocus={handleFocus}
          classNames={{
            input: 'text-white text-[18px] font-bold placeholder:pl-[26px] placeholder:text-white',
            inputWrapper: 'h-[65px] w-[164px] bg-[#8959E6]',
          }}
          chamferLength={{ x: 40, y: 30 }}
          polygon={Rectagon}
        />
        <img src="/assets/searchButton.svg" className="absolute right-7 top-7" />
      </div>

      {isFocused && filteredData.length > 0 && (
        <ul className="absolute z-10 w-[50%] mt-2 bg-[#5A2761] text-white border rounded-lg shadow-md max-h-[250px] overflow-auto">
          {filteredData.map((item, idx) => (
            <li
              key={idx}
              className="px-4 py-2 hover:bg-[#231430] hover:rounded-lg cursor-pointer"
              onMouseDown={() => handleItemMouseDown(item.label)}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )}

      <Rectagon className="h-[65px] w-[164px] bg-[#8959E6]" chamferLength={{ x: 40, y: 30 }}>
        <p className="text-white font-bold px-6 py-2 rounded-full text-[18px] flex gap-1">
          | Create
        </p>
      </Rectagon>
    </div>
  )
}

export default SearchableInputDropdown

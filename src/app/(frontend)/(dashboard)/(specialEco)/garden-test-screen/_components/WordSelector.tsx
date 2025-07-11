import { useState } from 'react'
import { WORD_OPTIONS } from '@/utils/constant'

const WordSelector = () => {
  const [selectedWord, setSelectedWord] = useState(WORD_OPTIONS[0])

  return (
    <div className="flex gap-[72px] mt-12 justify-center text-sm font-bold">
      {WORD_OPTIONS.map((word) => (
        <button
          key={word}
          onClick={() => setSelectedWord(word)}
          className={`text-[20px] font-extrabold  ${
            selectedWord === word ? 'text-[#F2EB2E]' : 'text-white'
          }`}
        >
          {word}
        </button>
      ))}
    </div>
  )
}

export default WordSelector

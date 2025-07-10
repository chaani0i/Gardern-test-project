import { WORD_OPTIONS } from '@/utils/constant'

const WordSelector = () => {
  return (
    <div className="flex gap-[72px] mt-12 justify-center text-sm font-bold">
      {WORD_OPTIONS.map((word, i) => (
        <button
          key={word}
          className={`${i === 0 ? 'text-[#F2EB2E]' : 'text-white opacity-60'} text-[20px] font-extrabold`}
        >
          {word}
        </button>
      ))}
    </div>
  )
}

export default WordSelector

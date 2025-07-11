import { Rectagon } from '@/components/atoms/polygon/rectagon'
import React, { useState } from 'react'
import CategorySidebar from '../../garden-test-screen-2/_components/CategorySidebar'
import FertilizeHeader from '../../garden-test-screen-2/_components/FertilizeHeader'
import WordSelector from '../../garden-test-screen-2/_components/WordSelector'
import SearchableInputDropdown from '../../garden-test-screen-2/_components/SearchableInputDropdown'
import PolygonIcons from '../../garden-test-screen-2/_components/PolygonIcons'

const GardenTestScreen2 = () => {
  const [activePolygon, setActivePolygon] = useState<string | null>(null)
  const handlePolygonClick = (key: string) => setActivePolygon(key)
  return (
    <>
      <div className="mt-[77px] lg:mt-[106px] w-[500px] text-center">
        <p className="text-[24px] text-white font-bold">
          Let your spirit run free, blooming in every direction
        </p>
      </div>

      <div className="relative w-full">
        <div className="w-full absolute flex justify-center top-11 z-0 pointer-events-none">
          <div className="border-t-5 border-[#5F3F9C] w-[1440px]" />
        </div>

        <div className="relative mt-2 flex justify-center z-[10]">
          <Rectagon className="w-[1032px] z-[10]">
            <div className="flex w-full h-[700px] z-[10]">
              <CategorySidebar />
              <div className="flex-1 p-8 bg-[#6A4E87] relative flex flex-col items-center gap-6 text-center z-[10]">
                <FertilizeHeader />
                <h2 className="text-white text-[24px] font-semibold w-[350px] mt-16 leading-snug">
                  Which words are <br className="sm:hidden" /> nourishing your journey?
                </h2>
                <WordSelector />
                <div className="flex flex-col justify-between h-[380px]">
                  <SearchableInputDropdown />
                  <div className="flex flex-wrap gap-4 justify-center items-center mt-4 ml-6">
                    <PolygonIcons
                      activePolygon={activePolygon}
                      handlePolygonClick={handlePolygonClick}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Rectagon>
        </div>
      </div>
    </>
  )
}

export default GardenTestScreen2

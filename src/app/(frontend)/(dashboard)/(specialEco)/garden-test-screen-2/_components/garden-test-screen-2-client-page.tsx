'use client'

import { useState } from 'react'
import { DesignContextProvider } from '@/hooks/use-design-context'
import { BodyCard } from '@/components/organisms/body-card/body-card'
import { CustomHeaderCard } from '@/features/layout/footer/custom-header-card'
import { Rectagon } from '@/components/atoms/polygon/rectagon'
import RadialBeePolygon from './RadialBeePolygon'
import CategorySidebar from './CategorySidebar'
import FertilizeHeader from './FertilizeHeader'
import WordSelector from './WordSelector'
import SearchableInputDropdown from './SearchableInputDropdown'
import PolygonIcons from './PolygonIcons'
import { useRouter } from 'next/navigation'

import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'
import { twMerge } from 'tailwind-merge'
import { ArrowLeftIcon } from '@/components/atoms/icons'

const OnboardingGardenTestScreen = () => {
  const [activePolygon, setActivePolygon] = useState<string | null>(null)
  const router = useRouter()

  const handlePolygonClick = (key: string) => setActivePolygon(key)
  function handleBack() {
    router.push(`/onboarding-action`)
  }

  return (
    <div className="flex size-full flex-col items-center">
      <RadialBeePolygon />

      <DesignContextProvider stroke="#8959E6" strokeWidth={4}>
        <BodyCard
          title={['creativity', 'Compost']}
          headerCardType="separated"
          roofAngle={38}
          className="w-full mt-[-90px] pb-[20px] flex flex-col justify-start max-w-[1440px] bg-cover z-30"
          headerCardProps={{
            separatorStroke: 0,
            separatorFill: '#F2EB2E',
            tipAngle: 75,
            className:
              'text-[22px] bg-[radial-gradient(circle,_#825FA3_10%,_#100E1A_70%)] h-[65px] md:h-[88px] min-w-[90%] max-w-[300px] sm:min-w-[420px] md:min-w-[554.63px] md:max-w-[554.63px]',
            classNames: {
              name: 'h-full w-full flex justify-center items-center',
              leftTitle: 'text-[22px] sm:text-[28px] md:text-[36px] text-white font-black',
              rightTitle: 'text-[22px] sm:text-[28px] md:text-[36px] text-white font-black',
            },
          }}
          style={{
            background:
              'linear-gradient(to right, rgba(16, 14, 26, 1), rgba(130, 95, 163, 1), rgba(16, 14, 26, 1))',
          }}
        >
          <div
            className="hidden absolute m-auto w-full md:flex justify-between z-40"
            style={{ maxWidth: '820px', transform: `translateY(calc(-50% - 2px))` }}
          >
            <RegularPolygon
              as="button"
              type="button"
              sides={8}
              className="flex items-center gap-7 size-[85px] bg-[#231430] disabled:bg-color-5 group"
              stroke="rgb(var(--color-2))"
              onClick={handleBack}
              style={{
                transform: `translateX(calc(-50% - 8px))`,
              }}
            >
              <ArrowLeftIcon className={twMerge(`size-[28px] `, 'text-color-2')} />
            </RegularPolygon>
          </div>
          <div className="mt-[106px] mb-10 w-[500px] text-center">
            <p className="text-[24px] text-white font-bold">
              Let your spirit run free, blooming in every direction
            </p>
          </div>

          <div className="relative w-full">
            <div className="w-full absolute flex justify-center top-11 z-0 pointer-events-none">
              <div className="border-t-5 border-[#5F3F9C] w-[1440px]" />
            </div>

            <div className="relative mt-2  flex justify-center z-[10]">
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
          <div className="relative ">
            <CustomHeaderCard
              tipAngle={75}
              strokeWidth={3}
              stroke={'rgb(var(--color-1))'}
              className="w-[336px] bg-color-1 h-[26px]  mt-10 mb-5 md:h-[45px] flex items-center justify-center"
            >
              <p className="text-black font-bold text-[24px]">share your spout</p>
            </CustomHeaderCard>
            <span className="absolute top-5 left-[45%] text-[24px]">🌸</span>
          </div>
        </BodyCard>
      </DesignContextProvider>
    </div>
  )
}

export default OnboardingGardenTestScreen

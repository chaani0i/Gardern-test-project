'use client'

import { useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/atoms/icons'
import { DesignContextProvider } from '@/hooks/use-design-context'
import { twMerge } from 'tailwind-merge'
import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'

import { BodyCard } from '@/components/organisms/body-card/body-card'
import { CustomHeaderCard } from '@/features/layout/footer/custom-header-card'
import GardenTestScreen1 from './GardenTestScreen1'
import GardenTestScreen2 from './GardenTestScreen2'
import RadialBeePolygon from '../../garden-test-screen-2/_components/RadialBeePolygon'

const GardenTestClientPage = () => {
  const [isShow, setIsShow] = useState<boolean | undefined>(undefined)
  return (
    <div className="flex size-full flex-col items-center">
      <RadialBeePolygon />
      <DesignContextProvider stroke="#5F3F9C" strokeWidth={4}>
        <BodyCard
          title={['creativity', 'Compost']}
          className="min-h-[1278px] -mt-[90px] w-full justify-start bg-cover flex flex-col gap-10 max-w-[1440px] items-center z-20"
          headerCardType="separated"
          roofAngle={38}
          headerCardProps={{
            tipAngle: 75,
            className:
              'text-[22px] bg-[radial-gradient(circle,_#825FA3_10%,_#100E1A_70%)] h-[65px] md:h-[88px] min-w-[90%] max-w-[300px] sm:min-w-[420px] md:min-w-[554.63px] md:max-w-[554.63px]',
            classNames: {
              name: 'h-full w-full flex justify-center items-center',
              leftTitle:
                'text-[22px] text-[#FFFFFF] leading-[44.6px] sm:text-[28px] sm:leading-[54.6px] md:text-[36px] md:leading-[76.07px] font-black',
              rightTitle:
                'text-[22px] text-[#FFFFFF] leading-[44.6px] sm:text-[28px] sm:leading-[54.6px] md:text-[36px] md:leading-[76.07px] font-black',
            },
            separatorFill: '#F2EB2E',
            separatorStroke: 0,
          }}
          style={{
            background:
              'linear-gradient(to right, rgba(16, 14, 26, 1), rgba(130, 95, 163, 1), rgba(16, 14, 26, 1))',
          }}
        >
          <section className="w-full flex flex-col gap-10 items-center justify-between relative">
            <div
              className="hidden absolute m-auto w-full md:flex justify-between z-40"
              style={{ maxWidth: '820px', transform: `translateY(calc(-50% - 2px))` }}
            >
              {isShow ? (
                <RegularPolygon
                  as="button"
                  type="button"
                  sides={8}
                  onClick={() => setIsShow(false)}
                  className="flex items-center gap-7 size-[85px] bg-[#231430] disabled:bg-color-5 group"
                  stroke="rgb(var(--color-2))"
                  style={{
                    transform: `translateX(calc(-50% - 8px))`,
                  }}
                >
                  <ArrowLeftIcon className={twMerge(`size-[28px] `, 'text-color-2')} />
                </RegularPolygon>
              ) : (
                <div />
              )}
              {!isShow && (
                <RegularPolygon
                  as="button"
                  type="button"
                  sides={8}
                  onClick={() => setIsShow(true)}
                  className="flex items-center gap-7 size-[85px] bg-[#231430] disabled:bg-color-5 group translate-x-1/2"
                  stroke="rgb(var(--color-2))"
                  style={{
                    transform: `translateX(calc(50% + 8px))`,
                  }}
                >
                  <ArrowRightIcon className={twMerge(`size-[28px] `, 'text-color-2')} />
                </RegularPolygon>
              )}
            </div>

            {isShow ? <GardenTestScreen2 /> : <GardenTestScreen1 />}
          </section>

          {isShow ? (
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
          ) : (
            <CustomHeaderCard
              tipAngle={75}
              strokeWidth={3}
              stroke={'rgb(var(--color-1))'}
              className="w-[336px] bg-color-1 h-[26px] mt-10 mb-5 md:h-[45px]"
            >
              <p className="text-black font-bold text-[24px]">next</p>
            </CustomHeaderCard>
          )}
        </BodyCard>
      </DesignContextProvider>
    </div>
  )
}

export default GardenTestClientPage

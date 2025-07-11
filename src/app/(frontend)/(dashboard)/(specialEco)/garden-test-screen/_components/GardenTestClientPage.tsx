'use client'

import { ArrowLeftIcon, ArrowRightIcon } from '@/components/atoms/icons'
import { DesignContextProvider } from '@/hooks/use-design-context'
import { twMerge } from 'tailwind-merge'
import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'
import { BodyCard } from '@/components/organisms/body-card/body-card'
import { CustomHeaderCard } from '@/features/layout/footer/custom-header-card'
import GardenTestScreen1 from './GardenTestScreen1'
import GardenTestScreen2 from './GardenTestScreen2'
import RadialBeePolygon from './RadialBeePolygon'
import { useStepperPovider } from '../../../StepperPovider'
import { useState } from 'react'

const GardenTestClientPage = () => {
  const { setIsShow, isShow } = useStepperPovider()
  const [isHover, setIsHover] = useState<boolean | undefined>(false)

  const handleShowNext = () => {
    setIsHover(false)
    setIsShow(true)
  }
  const handleShowPrevious = () => {
    setIsHover(false)
    setIsShow(false)
  }

  return (
    <div className="flex size-full flex-col items-center">
      <RadialBeePolygon />
      <DesignContextProvider stroke="#5F3F9C" strokeWidth={4}>
        <BodyCard
          title={['creativity', 'Compost']}
          className="bg-custom-gradient min-h-[1076px] -mt-[90px] w-full justify-start bg-cover flex flex-col gap-10 max-w-[1440px] items-center z-20"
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
        >
          <section className="w-full flex flex-col gap-10 items-center justify-between relative">
            <div className="hidden absolute m-auto w-full md:flex justify-between z-40 -translate-y-[calc(50%+2px)] max-w-[820px]">
              {isShow ? (
                <RegularPolygon
                  as="button"
                  type="button"
                  sides={8}
                  onClick={handleShowPrevious}
                  className="flex items-center gap-7 size-[85px] bg-[#231430] hover:bg-[#825FA3] disabled:bg-color-5 group -translate-x-[calc(50%+8px)]"
                  stroke={!isHover ? 'rgb(var(--color-2))' : 'rgb(var(--color-1))'}
                  onMouseOver={() => setIsHover(true)}
                  onMouseLeave={() => setIsHover(false)}
                >
                  <ArrowLeftIcon
                    className={twMerge(`size-[28px]`, !isHover ? 'text-color-2' : 'text-color-1')}
                  />
                </RegularPolygon>
              ) : (
                <div />
              )}
              {!isShow && (
                <RegularPolygon
                  as="button"
                  type="button"
                  sides={8}
                  onClick={handleShowNext}
                  className="flex items-center gap-7 size-[85px] bg-[#231430] hover:bg-[#825FA3] disabled:bg-color-5 group translate-x-[calc(50%+8px)]"
                  stroke={!isHover ? 'rgb(var(--color-2))' : 'rgb(var(--color-1))'}
                  onMouseOver={() => setIsHover(true)}
                  onMouseLeave={() => setIsHover(false)}
                >
                  <ArrowRightIcon
                    className={twMerge(`size-[28px]`, !isHover ? 'text-color-2' : 'text-color-1')}
                  />
                </RegularPolygon>
              )}
            </div>

            {isShow ? <GardenTestScreen2 /> : <GardenTestScreen1 />}
          </section>

          {isShow ? (
            <div className="relative">
              <CustomHeaderCard
                tipAngle={75}
                strokeWidth={3}
                stroke={'rgb(var(--color-1))'}
                className="w-[336px] bg-color-1 h-[26px] mt-3 md:h-[45px] flex items-center justify-center"
              >
                <p className="text-black font-bold text-[24px]">share your spout</p>
              </CustomHeaderCard>
              <span className="absolute -top-[10px] left-[45%] text-[24px]">🌸</span>
            </div>
          ) : (
            <div onClick={handleShowNext} className="mt-12 cursor-pointer">
              <CustomHeaderCard
                tipAngle={75}
                strokeWidth={3}
                stroke={'rgb(var(--color-1))'}
                className="w-[336px] bg-color-1 h-[26px]  md:h-[45px] flex items-center justify-center"
              >
                <p className="text-black font-bold text-[24px]">next</p>
              </CustomHeaderCard>
            </div>
          )}
        </BodyCard>
      </DesignContextProvider>
    </div>
  )
}

export default GardenTestClientPage

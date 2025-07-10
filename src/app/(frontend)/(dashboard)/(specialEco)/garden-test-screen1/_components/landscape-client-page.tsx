'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@/components/atoms/icons'
import { RegularOctagon } from '@/components/atoms/polygon/regular-octagon'
import { DesignContextProvider } from '@/hooks/use-design-context'
import { useStepperContentContext } from '@/hooks/use-stepper-content-context'
import { useResponsiveValue } from '@/hooks/use-responsive-value'
import { Rexagon } from '@/components/atoms/polygon/rexagon'
import { twMerge } from 'tailwind-merge'
import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'
import { useAuth } from '@/features/providers/auth'
import useLandscapeStore from '@/stores/landscape-store'

import CommonBodyCard from '@/components/common-body-card'
import RadialPolygon from '@/components/molecules/radial-polygon/radial-polygon'
import { BodyCard } from '@/components/organisms/body-card/body-card'
import { Tooltip } from '@/components/atoms/tooltip'
import { CustomHeaderCard } from '@/features/layout/footer/custom-header-card'
interface props {
  specialEco: string
  specialEcosystem: any
  cocoon: any
}
const OnboardingLandscapeClientPage = () => {
  const octagonSize = useResponsiveValue({
    base: 350,
    sm: 450,
    md: 528,
  })
  const innerOctagonSize = useResponsiveValue<string | number>({
    base: 180,
    sm: 200,
    md: 225,
  })

  const sliders = [
    {
      id: 'big-ideas',
      label: 'big ideas',
      badge: 'the spark that ignites your vision',
      defaultValue: 50,
    },
    {
      id: 'main-points',
      label: 'main points',
      badge: 'the spark that ignites your vision',
      defaultValue: 50,
    },
    {
      id: 'facts',
      label: 'facts and flourishes',
      badge: 'the spark that ignites your vision',
      defaultValue: 50,
    },
    {
      id: 'editing',
      label: 'editing',
      badge: 'the spark that ignites your vision',
      defaultValue: 50,
    },
    {
      id: 'polish',
      label: 'final polish',
      badge: 'the spark that ignites your vision',
      defaultValue: 50,
    },
  ]

  return (
    <div className="flex size-full flex-col items-center">
      <div
        style={{ width: octagonSize, height: octagonSize }}
        className="relative mt-[-65px] md:mt-[-60px] z-0 flex flex-col items-center justify-center gap-[57.85px]"
      >
        <RadialPolygon
          sides={8}
          rotation={45}
          numLayers={2}
          coreSize={0.43}
          boundary={{
            radii: { strokeWidth: 0, stroke: 'rgb(var(--color-2))' },
            chord: { strokeWidth: 0, stroke: 'rgb(var(--color-2))' },
            inner: { stroke: 'rgb(var(--color-4))', strokeWidth: 4 },
            outer: { stroke: 'rgb(var(--color-4))', strokeWidth: 5 },
          }}
          style={{
            width: octagonSize,
            height: octagonSize,
            background:
              'conic-gradient(from 89.99deg at 50% 50%, rgb(var(--color-8)) 0deg, rgb(var(--color-8)) 212.4deg, rgb(var(--color-9)) 313.2deg, rgb(var(--color-8)) 360deg)',
          }}
        >
          <img
            alt="banner"
            src="/assets/main.svg"
            className="h-full object-cover object-center"
            style={{
              width: innerOctagonSize,
            }}
          />
        </RadialPolygon>
      </div>

      <DesignContextProvider stroke="#5F3F9C" strokeWidth={4}>
        <BodyCard
          title={['creativity', 'Compost']}
          className="min-h-[1278px] w-full justify-start bg-cover flex flex-col gap-10 max-w-[1440px] items-center z-0"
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
              <RegularPolygon
                as="button"
                type="button"
                sides={8}
                className="flex items-center gap-7 size-[85px] bg-[#231430] disabled:bg-color-5 group"
                stroke="rgb(var(--color-2))"
                style={{
                  transform: `translateX(calc(-50% - 8px))`,
                }}
              >
                <ArrowLeftIcon className={twMerge(`size-[28px] `, 'text-color-2')} />
              </RegularPolygon>
              <RegularPolygon
                as="button"
                type="button"
                sides={8}
                className="flex items-center gap-7 size-[85px] bg-[#231430] disabled:bg-color-5 group translate-x-1/2"
                stroke="rgb(var(--color-2))"
                style={{
                  transform: `translateX(calc(50% + 8px))`,
                }}
              >
                <ArrowRightIcon className={twMerge(`size-[28px] `, 'text-color-2')} />
              </RegularPolygon>
            </div>

            <section className="w-full mt-[70px] md:mt-[80px] flex flex-col items-center gap-10 md:gap-[50px]">
              <p className="max-w-[490px] px-4 md:px-0 text-center text-[24px] font-bold text-white">
                Let your spirit run free, blooming in every direction
              </p>
              <div className="w-full absolute flex justify-center top-[245px] z-0 pointer-events-none">
                <div className="border-t-5 border-[#5F3F9C] w-[1440px]" />
              </div>
              <div className="relative w-full max-w-[760px] mx-auto">
                {/* Background image shape */}
                <img
                  src="/assets/Union.svg"
                  alt="border"
                  className="w-full h-auto object-contain pointer-events-none"
                />

                {/* 'me' label on border (left side) */}

                {/* Content over the image */}
                <section className="absolute inset-0 flex flex-col items-center justify-start px-4">
                  {/* Header Hexagon */}
                  <div className="relative">
                    <img src="/assets/Rectangle.svg" />
                    <p className="text-[#131313] top-2 left-[30%] absolute font-700 font-bold text-[24px]">
                      AI humometer
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-center text-white text-[20px] font-bold mb-14 mt-6">
                    how much is your writing, and how much from AI?
                  </p>

                  {/* Sliders */}
                  <div className="flex flex-col gap-10 w-full">
                    {sliders.map((slider) => (
                      <div key={slider.id} className="relative flex flex-col items-center w-full">
                        <div className="absolute top-[34%] -left-3 -translate-y-1/2 -translate-x-1/2 z-20">
                          <RegularOctagon
                            strokeWidth={5}
                            stroke="rgb(var(--color-4))"
                            className="flex items-center justify-center font-bold text-xs w-[40px] h-[40px] bg-[#1B0B2E] text-white"
                          >
                            me
                          </RegularOctagon>
                        </div>

                        <div className="absolute top-[34%] -right-3 -translate-y-1/2 translate-x-1/2 z-20">
                          <RegularOctagon
                            strokeWidth={5}
                            stroke="rgb(var(--color-4))"
                            className="flex items-center justify-center font-bold text-xs w-[40px] h-[40px] bg-[#1B0B2E] text-white"
                          >
                            AI
                          </RegularOctagon>
                        </div>
                        <span className="absolute -top-9 left-8 text-[20px] font-bold capitalize text-white">
                          {slider.label}
                        </span>

                        <style>
                          {`
                                      .image-thumb-slider {
                                      appearance: none;
                                      width: 100%;
                                      height: 20px;
                                      background: transparent;
                                    }

                                    .image-thumb-slider::-webkit-slider-thumb {
                                      -webkit-appearance: none;
                                      appearance: none;
                                      height: 40px;
                                      width: 40px;
                                      background: url('/assets/Polygonrange.svg') no-repeat center center;
                                      background-size: cover;
                                      cursor: pointer;
                                      border: none;
                                      margin-top: -3px;
                                    }

                                    .image-thumb-slider::-moz-range-thumb {
                                      height: 20px;
                                      width: 20px;
                                      background: url('/path-to-your-image.png') no-repeat center center;
                                      background-size: cover;
                                      cursor: pointer;
                                      border: none;
                                    }
                                `}
                        </style>
                        <div className="relative w-full">
                          <Tooltip
                            content={slider.badge}
                            polygon={Rexagon}
                            className="h-[40px] w-[250px] bg-[#F2EB2E] text-[13px] font-bold text-color-8"
                            tipAngle={120}
                            classNames={{
                              base: 'before:w-[20px] before:h-[20px] before:bg-color-2',
                            }}
                            strokeWidth={0}
                            showArrow
                            placement="top"
                          >
                            <input
                              type="range"
                              min="0"
                              max="100"
                              defaultValue={slider.defaultValue}
                              className="w-0 h-0 appearance-none bg-[#231430] border-[#8959E6] border-[4px] z-10 relative image-thumb-slider"
                            />
                          </Tooltip>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="w-full flex justify-center mt-7">
                    <RegularOctagon
                      strokeWidth={5}
                      stroke="#F2EB2E"
                      className="w-[60px] h-[60px] bg-[#F6AA22]  border-[#F2EB2E]  border-[4px] flex items-center justify-center"
                    >
                      <p className=" text-[32px] text-white leading-none font-bold">−</p>
                    </RegularOctagon>
                  </div>
                </section>
              </div>
            </section>

            <section className="z-40 p-5 flex md:hidden w-full items-center justify-between">
              <RegularPolygon
                as="button"
                type="button"
                sides={8}
                className="flex items-center gap-7 size-10 bg-color-4 disabled:bg-color-5 group"
                stroke="rgb(var(--color-2))"
                strokeWidth={2}
              >
                <ArrowLeftIcon className={twMerge(`size-3 `, 'text-color-2')} />
              </RegularPolygon>

              <RegularPolygon
                as="button"
                type="button"
                sides={8}
                className="flex items-center gap-7 size-10 bg-color-4 disabled:bg-color-5 group"
                stroke="rgb(var(--color-2))"
                strokeWidth={2}
              >
                <ArrowRightIcon className={twMerge(`size-3 `)} />
              </RegularPolygon>
            </section>
          </section>

          <CustomHeaderCard
            tipAngle={75}
            strokeWidth={3}
            stroke={'rgb(var(--color-1))'}
            className="w-[336px] bg-color-1 h-[26px] mt-10 mb-5 md:h-[45px]"
          >
            <p className="text-black font-bold text-[24px]">next</p>
          </CustomHeaderCard>
        </BodyCard>
      </DesignContextProvider>
    </div>
  )
}

export default OnboardingLandscapeClientPage

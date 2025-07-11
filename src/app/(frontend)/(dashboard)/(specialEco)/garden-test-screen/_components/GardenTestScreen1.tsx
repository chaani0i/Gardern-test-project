import { Rectagon } from '@/components/atoms/polygon/rectagon'
import { RegularOctagon } from '@/components/atoms/polygon/regular-octagon'
import { Rexagon } from '@/components/atoms/polygon/rexagon'
import { Tooltip } from '@/components/atoms/tooltip'
import { SLIDERS } from '@/utils/constant'
import React from 'react'

const GardenTestScreen1 = () => {
  return (
    <section className="w-full mt-[30px] md:mt-[77px] flex flex-col items-center">
      <p className="max-w-[490px] lg:mt-[29px]  px-4 md:px-0 text-center text-[24px] font-bold text-white">
        Let your spirit run free, blooming in every direction
      </p>
      <div className="w-full absolute flex justify-center top-[233px] lg:top-[262px] z-0 pointer-events-none">
        <div className="border-t-5 border-[#5F3F9C] w-[1440px]" />
      </div>
      <div className="relative w-[822px]  mx-auto">
        <Rectagon className="w-full mt-[52px] bg-[#6A4E87] h-[540px] pointer-events-none" />
        <section className="absolute inset-0 top-14 flex flex-col items-center  justify-start px-4">
          <div className="relative ">
            <img src="/assets/Rectangle.svg" />
            <p className="text-[#131313] top-2 left-[30%] absolute font-700 font-bold text-[24px]">
              AI humometer
            </p>
          </div>

          <p className="text-center text-white text-[20px] font-bold mb-14 mt-6">
            how much is your writing, and how much from AI?
          </p>

          <div className="flex flex-col gap-10 w-full">
            {SLIDERS.map((slider) => (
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

          <div className="w-full flex justify-center mt-12">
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
  )
}

export default GardenTestScreen1

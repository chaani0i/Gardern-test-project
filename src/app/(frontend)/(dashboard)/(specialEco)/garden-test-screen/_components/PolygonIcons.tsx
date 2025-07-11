'use client'

import { ICONS, MOUNT_MENU_ITEMS, TEA_MENU_ITEMS } from '@/utils/constant'
import { Tooltip } from '@/components/atoms/tooltip'
import { RegularPolygon } from '@/components/atoms/polygon/regular-polygon'
import CustomDropdown from './CustomDropdown'

const PolygonIcons = ({ activePolygon, handlePolygonClick }: any) => {
  return (
    <div className="flex gap-10">
      {ICONS.map(({ key, img, tooltip }) => {
        const commonProps = {
          as: 'button',
          type: 'button',
          sides: 8,
          className: `flex items-center gap-7 size-[60px] ${
            activePolygon === key ? 'bg-[#F2EB2E]' : 'bg-black'
          } disabled:bg-color-5 group`,
          stroke: 'rgb(var(--color-2))',
          style: { transform: 'translateX(calc(-50% - 8px))' },
          children: <img src={img} alt={`${key} icon`} />,
        }

        return key === 'tea' || key === 'mount' ? (
          <CustomDropdown
            key={key}
            menuItems={key === 'tea' ? TEA_MENU_ITEMS : MOUNT_MENU_ITEMS}
            activeItemLabel={key === 'tea' ? 'Tea' : 'nature'}
            triggerComponent={({ ...props }) => (
              <RegularPolygon {...props}>
                <div className="group">
                  <Tooltip className="bg-color-1 text-black font-extrabold" content={tooltip}>
                    {commonProps.children}
                  </Tooltip>
                </div>
              </RegularPolygon>
            )}
            triggerProps={{
              ...commonProps,
              children: commonProps.children,
            }}
            onOpenChange={(isOpen) => isOpen && handlePolygonClick(key)}
          />
        ) : (
          <Tooltip key={key} className="bg-color-1 text-black font-extrabold" content={tooltip}>
            <RegularPolygon {...commonProps} onClick={() => handlePolygonClick(key)} />
          </Tooltip>
        )
      })}
    </div>
  )
}

export default PolygonIcons

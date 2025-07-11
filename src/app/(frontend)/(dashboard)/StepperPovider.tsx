'use client'
import { createContext, useContext, useState } from 'react'

export const StepperContext = createContext(null)

export const StepperPovider = ({ children }) => {
  const [isShow, setIsShow] = useState<boolean>(false)

  return <StepperContext.Provider value={{ isShow, setIsShow }}>{children}</StepperContext.Provider>
}

export const useStepperPovider = () => useContext(StepperContext)

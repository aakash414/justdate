'use client'

import { Heart } from 'lucide-react'

interface ProgressMeterProps {
  progress: number
}

export function ProgressMeter({ progress = 80 }: ProgressMeterProps) {
  const radius = 100
  const strokeWidth = 4
  const normalizedProgress = progress / 100
  
  // Calculate the range width (20% of the total arc)
  const rangeWidth = Math.PI * 0.2 // 20% of π (half circle)
  
  // Calculate the center angle based on progress
  const centerAngle = Math.PI + Math.PI * normalizedProgress
  
  // Calculate start and end angles for the range
  const startAngle = centerAngle - (rangeWidth / 2)
  const endAngle = centerAngle + (rangeWidth / 2)
  
  // Calculate the coordinates for the progress point
  const x = radius + radius * Math.cos(centerAngle)
  const y = radius + radius * Math.sin(centerAngle)
  
  // Create the SVG arc path
  const createArcPath = (startAngle: number, endAngle: number) => {
    const start = {
      x: radius + radius * Math.cos(startAngle),
      y: radius + radius * Math.sin(startAngle)
    }
    const end = {
      x: radius + radius * Math.cos(endAngle),
      y: radius + radius * Math.sin(endAngle)
    }
    const largeArcFlag = endAngle - startAngle <= Math.PI ? "0" : "1"
    
    return `M ${start.x},${start.y} A ${radius},${radius} 0 ${largeArcFlag} 1 ${end.x},${end.y}`
  }

  return (
    <div className="relative w-[200px] h-[100px] mx-auto">
      <svg
        width="200"
        height="100"
        viewBox="0 0 200 100"
        className="transform rotate-0"
      >
        {/* Background arc */}
        <path
          d={createArcPath(Math.PI, Math.PI * 2)}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
        />
        
        {/* Range arc */}
        <path
          d={createArcPath(startAngle, endAngle)}
          fill="none"
          stroke="#FF9B5C"
          strokeWidth={strokeWidth}
        />
        
        {/* Progress indicator dot */}
        <circle
          cx={x}
          cy={y}
          r={6}
          fill="#FF9B5C"
        />
        
        {/* Heart icon in the middle */}
        <g transform={`translate(${radius - 12}, 75)`}>
          <Heart size={24} className="text-pink-500" />
        </g>
      </svg>
    </div>
  )
}

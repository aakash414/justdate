'use client'

import Image from 'next/image'

interface ProgressMeterProps {
  progress: number
}

export function ProgressMeter({ progress }: ProgressMeterProps) {
  const radius = 80
  const strokeWidth = 4
  const normalizedProgress = progress / 100

  const startAngle = Math.PI
  const endAngle = 2 * Math.PI
  const progressAngle = startAngle + (endAngle - startAngle) * normalizedProgress

  const x = radius + radius * Math.cos(progressAngle)
  const y = radius + radius * Math.sin(progressAngle)

  const createArcPath = (start: number, end: number) => {
    const startPoint = {
      x: radius + radius * Math.cos(start),
      y: radius + radius * Math.sin(start)
    }
    const endPoint = {
      x: radius + radius * Math.cos(end),
      y: radius + radius * Math.sin(end)
    }
    return `M ${startPoint.x},${startPoint.y} A ${radius},${radius} 0 0 1 ${endPoint.x},${endPoint.y}`
  }

  return (
    <div className="relative w-[180px] mx-auto">
      <svg
        width="180"
        height="100"
        viewBox="0 0 180 100"
        className="mx-auto"
        style={{ overflow: 'visible' }}
      >
        <g transform="translate(10, 10)">
          <path
            d={createArcPath(startAngle, endAngle)}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d={createArcPath(startAngle, progressAngle)}
            fill="none"
            stroke="#FF9B5C"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle
            cx={x}
            cy={y}
            r={6}
            fill="#FF9B5C"
          />
        </g>
      </svg>
      <div className="flex justify-between" style={{ width: '180px', margin: '0 auto', marginTop: '-4px' }}>
        <Image
          src="/icons/heartEmoji.svg"
          alt="Heart Emoji"
          width={20}
          height={20}
        />
        <Image
          src="/icons/hen.svg"
          alt="Hen"
          width={20}
          height={20}
        />
      </div>
    </div>
  )
}

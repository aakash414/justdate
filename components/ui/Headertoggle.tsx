import React, { useMemo } from 'react';

interface HeaderToggleProps {
    size: number;
    index: number;
}

const Headertoggle: React.FC<HeaderToggleProps> = ({ size, index }) => {
    const translationMap = useMemo(() => {
        const map: string[][] = [];

        for (let rowIndex = 0; rowIndex < size; rowIndex++) {
            const row: string[] = [];
            for (let colIndex = 0; colIndex < size; colIndex++) {
                if (rowIndex === 0) {
                    row.push(`${colIndex * 110}%`);
                } else {
                    row.push(
                        colIndex < rowIndex
                            ? `${rowIndex * 110}%`
                            : `${(rowIndex - 1) * 110}%`
                    );
                }
            }
            map.push(row);
        }

        return map;
    }, [size]);

    return (
        <div className="flex gap-3 mx-6 z-50 relative mt-10">
            {Array.from({ length: size }, (_, i) => (
                <div
                    key={i}
                    style={{width: `calc(${Math.floor(95 / size)}%)`, transform: `translateX(${translationMap[i][index]})`}}
                    className={`absolute h-[3px] first:!bg-[#FFFCF9] bg-[#FFFCF980] transition-transform duration-500 ease-in-out rounded-full`}
                />
            ))}
        </div>
    );
};

export default Headertoggle;

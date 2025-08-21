import { View, Text } from 'react-native'
import React from 'react'
import { CELL_SIZE, COLORS } from './_constants';

type Props = {
    body: Array<{ x: number; y: number }>;
};                    
export default function Snake({ body }: Props) {
  return (
    <>
      {body.map((segment, index) => {
        // Градиент от темно-синего к синему
        const intensity = 1 - (index / body.length) * 0.5;
        const blueColor = `rgb(0, ${102 * intensity}, ${255 * intensity})`;
        const isHead = index === 0;

        return (
          <View
            key={index}
            style={[{
              position: 'absolute',
              left: segment.x * CELL_SIZE,
              top: segment.y * CELL_SIZE,
              width: CELL_SIZE - 1, // Чуть меньше для красоты
              height: CELL_SIZE - 1,
//            backgroundColor: COLORS.snake,
              backgroundColor: blueColor,
              borderRadius: 4, // Скругленные углы
              borderWidth: 1,
              borderColor: '#0044cc',
              shadowColor: '#0066ff',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.3,
              shadowRadius: 2,
              zIndex: body.length - index, // Чтобы голова была поверх
            }, 
            isHead && {
                backgroundColor: '#0044ff',
                borderRadius: CELL_SIZE / 3,
                borderWidth: 2,
                borderColor: '#002288',
                zIndex: 1000,
            }]}
          />
        );
      })}
    </>
  );
}
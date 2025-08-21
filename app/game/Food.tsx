import { View, Text } from 'react-native'
import React from 'react'
import { CELL_SIZE, COLORS } from './_constants'

type Props = {
    position: { x: number; y: number };
}

export default function Food({ position }: Props) {
  return (
    <View
        style={{
            position: 'absolute',
            left: position.x * CELL_SIZE,
            top: position.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
            backgroundColor: COLORS.food,
            borderRadius: CELL_SIZE / 2,
        }}
    />
  )
}
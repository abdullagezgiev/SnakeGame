import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { CELL_SIZE, BOARD_SIZE, COLORS } from './_constants';
import { Direction } from './_types';
import { useState } from 'react';

type Props = {
    children: React.ReactNode;
    onSwipe: (direction: Direction) => void;
};

export default function GameBoard({ children, onSwipe }: Props) {
    const [lastSwipe, setLastSwipe] = useState<string>('');

    // const swipeGesture = Gesture.Pan()
    // .minDistance(20) // Минимальное расстояние для срабатывания
    // .onEnd((event) => {
    //   const { velocityX, velocityY } = event;

    //   // Определяем направление по скорости
    //   if (Math.abs(velocityX) > Math.abs(velocityY)) {
    //     // Горизонтальный свайп
    //     onSwipe(velocityX > 0 ? 'RIGHT' : 'LEFT');
    //   } else {
    //     // Вертикальный свайп  
    //     onSwipe(velocityY > 0 ? 'DOWN' : 'UP');
    //   }
    // });
    const swipeGesture = Gesture.Pan()
    .minDistance(20) // Минимальная дистанция срабатывания
    .onEnd((e) => {
        let newDirection: Direction;

        if (Math.abs(e.velocityX) > Math.abs(e.velocityY)) {
            newDirection = e.velocityX > 0 ? 'RIGHT' : 'LEFT';
        } else {
            newDirection = e.velocityY > 0 ? 'DOWN' : 'UP';
        }

        onSwipe(newDirection); // Теперь типы совпадают
    });    

    return (
        <GestureDetector gesture={swipeGesture}>
            <View style={{
                flex: 1,
                width: CELL_SIZE * BOARD_SIZE,
                height: CELL_SIZE * BOARD_SIZE,
                flexDirection: 'row',
                flexWrap: 'wrap',
                backgroundColor: COLORS.background,
                borderWidth: 2,
                borderColor: COLORS.gridLine,
                borderRadius: 8,
            }}>
            {/* Рисуем клетки шахматного порядка */}
            {Array(BOARD_SIZE * BOARD_SIZE).fill(0).map((_, index) => {
                const row = Math.floor(index / BOARD_SIZE);
                const col = index % BOARD_SIZE;
                const isEvenCell = (row + col) % 2 === 0;

                return (
                    <View
                        key={index}
                        style={{
                            width: CELL_SIZE,
                            height: CELL_SIZE,
                            backgroundColor: isEvenCell ? COLORS.cellEven : COLORS.cellOdd
                        }}
                    />
                )
            })}
                {children}
            </View>
        </GestureDetector>
    );
}
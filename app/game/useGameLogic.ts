import { useState, useEffect, useCallback } from 'react';
import { Direction } from './_types';
import { CELL_SIZE, BOARD_SIZE } from './_constants';

export default function useGameLogic() {
    const [snake, setSnake] = useState([{ x: 5, y: 5 }]);
    const [food, setFood] = useState({ x: 10, y: 10 });
    const [direction, setDirection] = useState<Direction>('RIGHT');
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    
    // Генерация новой еды
    const generateFood = useCallback(() => {
        const newFood = {
            x: Math.floor(Math.random() * BOARD_SIZE),
            y: Math.floor(Math.random() * BOARD_SIZE),
        };
        setFood(newFood);
    }, []);

    // Движение змейки
    const moveSnake = useCallback(() => {
        try {
            if (isGameOver || snake.length === 0) return;

            const head = { ...snake[0] };
            switch (direction) {
                case 'UP': head.y--; break;
                case 'DOWN': head.y++; break;
                case 'LEFT': head.x--; break;
                case 'RIGHT': head.x++; break;
            }

            // Проверка на валидность координат
            if (isNaN(head.x) || isNaN(head.y)) {
                throw new Error('Invalid snake head coordinates');
            }

            // Проверка столкновений
            if (
                head.x < 0 || head.x >= BOARD_SIZE ||
                head.y < 0 || head.y >= BOARD_SIZE ||
                snake.some(segment => segment.x === head.x && segment.y === head.y)
            ) {
                setIsGameOver(true);
                return;
            }

            const newSnake = [head, ...snake];
            if (head.x === food.x && head.y === food.y) {
                setScore(prev => prev + 1);
                generateFood();
            } else {
                newSnake.pop();
            }
            setSnake(newSnake);
        } catch (error) {
            console.error('Move snake error:', error);
            setIsGameOver(true);
        }
    }, [snake, direction, food, isGameOver, generateFood]); // Добавлен generateFood

    // Игровой цикл
    useEffect(() => {
        const gameLoop = setInterval(() => {
            try {
                if (!isGameOver) moveSnake();
            } catch (error) {
                console.error('Game loop error:', error);
                clearInterval(gameLoop);
                setIsGameOver(true);
            }
        }, 200);

        return () => clearInterval(gameLoop);
    }, [moveSnake, isGameOver]);

    // Обработка свайпов
    const handleSwipe = useCallback((newDirection: Direction) => {
        console.log('🔄 Swipe detected, trying to change direction to:', newDirection);
        console.log('📊 Current direction:', direction);

        const oppositeDirections: Record<Direction, Direction> = {
            'UP': 'DOWN',
            'DOWN': 'UP',
            'LEFT': 'RIGHT',
            'RIGHT': 'LEFT'
        };

        if (newDirection !== oppositeDirections[direction]) {
            console.log('Direction changed to:', newDirection);    
            setDirection(newDirection);
        }
    }, [direction]);

    return { snake, food, score, isGameOver, handleSwipe };
}
// import { useState, useEffect, useCallback } from 'react';
// import { Direction } from './types';
// import { CELL_SIZE, BOARD_SIZE } from './_constants';

// export default function useGameLogic() {
//     const [snake, setSnake] = useState([{ x: 5, y: 5 }]);
//     const [food, setFood] = useState({ x: 10, y: 10 });
//     const [direction, setDirection] = useState<Direction>('RIGHT');
//     const [score, setScore] = useState(0);
//     const [isGameOver, setIsGameOver] = useState(false);
    
//     // Генерация новой еды
//     const generateFood = useCallback(() => {
//         const newFood = {
//             x: Math.floor(Math.random() * BOARD_SIZE),
//             y: Math.floor(Math.random() * BOARD_SIZE),
//         };
//         setFood(newFood);
//     }, []);

//     // Движение змейки
//     const moveSnake = useCallback(() => {
//         try {
            
//         } catch (error) {
//             console.error('Move snake error:', error);
//             setIsGameOver(true);
//         }
//         if (isGameOver || snake.length === 0) return; // Защита от пустой змейки

//         const head = { ...snake[0] };
//         switch (direction) {
//             case 'UP': head.y--; break;
//             case 'DOWN': head.y++; break;
//             case 'LEFT': head.x--; break;
//             case 'RIGHT': head.x++; break;
//         }

//         // Проверка на валидность координат
//         if (isNaN(head.x) || isNaN(head.y)) {
//             throw new Error('Invalid snake head coordinates')
//         }

//         // Проверка столкновений
//         if (
//             head.x < 0 || head.x >= BOARD_SIZE ||
//             head.y < 0 || head.y >= BOARD_SIZE ||
//             snake.some(segment => segment.x === head.x && segment.y === head.y)
//         ) {
//             setIsGameOver(true);
//             return;
//         }

//         const newSnake = [head, ...snake];
//         if (head.x === food.x && head.y === food.y) {
//             setScore(prev => prev + 1);
//             generateFood();
//         } else {
//             newSnake.pop();
//         }
//         setSnake(newSnake);
//     }, [snake, direction, food, isGameOver]);

//     // Игровой цикл
//     useEffect(() => {
//         // const gameLoop = setInterval(moveSnake, 200);
//         // return () => clearInterval(gameLoop);
//         const gameLoop = setInterval(() => {
//             try {
//                 if (!isGameOver) moveSnake();
//             } catch (error) {
//                 console.error('Game loop error:', error);
//                 clearInterval(gameLoop);
//                 setIsGameOver(true);
//             }
//         }, 200);

//         return () => clearInterval(gameLoop);
//     }, [moveSnake, isGameOver]);

//     // Обработка свайпов
//     const handleSwipe = useCallback((newDirection: Direction) => {
//         // Запрещаем разворот на 180 градусов
//         const oppositeDirections: Record<Direction, Direction> = {
//             'UP': 'DOWN',
//             'DOWN': 'UP',
//             'LEFT': 'RIGHT',
//             'RIGHT': 'LEFT'
//         };

//         if (newDirection !== oppositeDirections [direction]) {
//             console.log('Direction changed to:', newDirection);    
//             setDirection(newDirection);
//         }
//         // setDirection(newDirection);
//     }, [direction]);

//     return { snake, food, score, isGameOver, handleSwipe };
// }

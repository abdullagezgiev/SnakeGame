import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import GameBoard from './GameBoard';
import Snake from './Snake';
import Food from './Food';
import useGameLogic from './useGameLogic';
import Controls from './Controls'; 
import { Direction } from './_types';

type Props = {
  children: React.ReactNode;
  onSwipe: (direction: Direction) => void;
}
// Стили для кнопки
const styles = StyleSheet.create({
  restartButton: {
    backgroundColor: '#00ff88',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#00cc66',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
    marginTop: 20,
  },
  restartButtonText: {
    color: '#003311',
    fontSize: 18,
    fontWeight: 'bold',
    textShadowColor: '#00ffaa',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default function GameScreen() {
  const { snake, food, score, isGameOver, handleSwipe } = useGameLogic();

  return (
    <View style={{ flex: 1, 
      alignItems: 'center', 
      paddingTop: 50,
      backgroundColor: '#f0fff0'
    }}>
      <Text style={{ 
        fontSize: 28,
        fontWeight: 'bold',
        color: '#006633',
        marginBottom: 20  
      }}>
        🐍 Score: {score}
      </Text>
      <GameBoard onSwipe={handleSwipe}>
        <Snake body={snake} />
        <Food position={food} />
      </GameBoard>

      {/* Добавляем кнопки управления */}
      <Controls onPress={handleSwipe}/>

      {isGameOver && (
        <TouchableOpacity 
          style={styles.restartButton}
          onPress={() => window.location.reload()}
        >
          <Text style={styles.restartButtonText}>🔄 RESTART GAME</Text>
        </TouchableOpacity>
      )}    
    </View>
  );
}
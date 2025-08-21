import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import { Direction } from './_types';

type Props = {
    onPress: (direction: Direction) => void;
};

export default function Controls({ onPress }: Props) {
  return (
    <View style={styles.container}>
        {/* Кнопка ВВЕРХ */} 
      <TouchableOpacity
        style={[styles.button, styles.upButton]}
        onPress={() => onPress('UP')}
      >
        <Text style={styles.buttonText}>▲</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        {/* Кнопка ВЛЕВО */}
        <TouchableOpacity
            style={[styles.button, styles.leftButton]}
            onPress={() => onPress('LEFT')}
        >
            <Text style={styles.buttonText}>◀</Text>
        </TouchableOpacity>

        {/* Кнопка ВПРАВО */}
        <TouchableOpacity
            style={[styles.button, styles.rightButton]}
            onPress={() => onPress('RIGHT')}
        >
            <Text style={styles.buttonText}>▶</Text>        
        </TouchableOpacity>
      </View>

        {/* Кнопка ВНИЗ */} 
        <TouchableOpacity
            style={[styles.button, styles.downButton]}
            onPress={() => onPress('DOWN')}
        >
            <Text style={styles.buttonText}>▼</Text>
        </TouchableOpacity>
    </View>
  )
}


const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginTop: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: 150,
        marginVertical: 10,
    },
    button: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0066cc',
    },
    buttonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    upButton: {
        backgroundColor: '#00aaff',
    },
    downButton: {
        backgroundColor: '#00aaff',
    },
    leftButton: {
        backgroundColor: '#0088cc',
    },
    rightButton: {
        backgroundColor: '#0088cc',
    },
});
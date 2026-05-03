import { useState, useCallback } from 'react';
import { SectionList, Text, View } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import styled, { useTheme } from 'styled-components/native';
import { mealGetAll } from '../storage/mealStorage';

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.COLORS.GRAY_7};
  padding: 24px;
`;
const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 40px;
  margin-bottom: 32px;
`;
const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
`;
const StatsCard = styled.TouchableOpacity`
  padding: 20px;
  border-radius: 8px;
  align-items: center;
  margin-bottom: 40px;
`;
const StatsValue = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
`;
const StatsText = styled.Text`
  font-size: 14px;
  color: ${({ theme }) => theme.COLORS.GRAY_2};
`;
const AddButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.GRAY_2};
  padding: 16px;
  border-radius: 6px;
  align-items: center;
  margin-bottom: 32px;
`;
const ButtonText = styled.Text`
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-weight: bold;
`;
const MealItem = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 14px 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.COLORS.GRAY_5};
  border-radius: 6px;
  margin-bottom: 8px;
`;
const MealTime = styled.Text`
  font-weight: bold;
  margin-right: 12px;
`;
const MealName = styled.Text`
  flex: 1;
  font-size: 16px;
`;
const StatusDot = styled.View`
  width: 14px;
  height: 14px;
  border-radius: 7px;
`;
const DateTitle = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-top: 24px;
  margin-bottom: 8px;
`;

export function Home() {
  const [meals, setMeals] = useState([]);
  const [percentage, setPercentage] = useState('0,00');
  const [isGood, setIsGood] = useState(true);
  const navigation = useNavigation();
  const theme = useTheme();

  async function fetchMeals() {
    const data = await mealGetAll();
    const formattedData = [];
    
    data.forEach(meal => {
      const dateIndex = formattedData.findIndex(item => item.title === meal.date);
      if (dateIndex > -1) {
        formattedData[dateIndex].data.push(meal);
      } else {
        formattedData.push({ title: meal.date, data: [meal] });
      }
    });

    setMeals(formattedData);

    if (data.length > 0) {
      const dietMeals = data.filter(m => m.isDiet).length;
      const calc = (dietMeals / data.length) * 100;
      setPercentage(calc.toFixed(2).replace('.', ','));
      setIsGood(calc >= 50);
    } else {
      setPercentage('0,00');
      setIsGood(true);
    }
  }

  useFocusEffect(useCallback(() => {
    fetchMeals();
  }, []));

  return (
    <Container>
      <Header>
        <Title>Daily Diet</Title>
      </Header>
      
      <StatsCard 
        style={{ backgroundColor: isGood ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }}
        onPress={() => navigation.navigate('statistics', { percentage, isGood })}
      >
        <StatsValue>{percentage}%</StatsValue>
        <StatsText>das refeições dentro da dieta</StatsText>
      </StatsCard>

      <Text style={{ fontSize: 16, marginBottom: 8 }}>Refeições</Text>
      <AddButton onPress={() => navigation.navigate('newMeal')}>
        <ButtonText>+ Nova refeição</ButtonText>
      </AddButton>

      <SectionList
        sections={meals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MealItem onPress={() => navigation.navigate('mealDetails', { meal: item })}>
            <MealTime>{item.time}</MealTime>
            <View style={{ width: 1, height: 14, backgroundColor: '#B9BBBC', marginRight: 12 }} />
            <MealName>{item.name}</MealName>
            <StatusDot style={{ backgroundColor: item.isDiet ? theme.COLORS.GREEN_MID : theme.COLORS.RED_MID }} />
          </MealItem>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <DateTitle>{title}</DateTitle>
        )}
        showsVerticalScrollIndicator={false}
      />
    </Container>
  );
}
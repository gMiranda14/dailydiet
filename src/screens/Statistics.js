import { useState, useCallback } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import styled, { useTheme } from 'styled-components/native';
import { TouchableOpacity, Text } from 'react-native';
import { mealGetAll } from '../storage/mealStorage';

const Container = styled.View`
  flex: 1;
`;
const Header = styled.View`
  padding: 60px 24px 24px;
  align-items: center;
  position: relative;
`;
const BackButton = styled.TouchableOpacity`
  position: absolute;
  left: 24px;
  top: 60px;
`;
const Value = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
`;
const Subtitle = styled.Text`
  font-size: 14px;
  color: ${({ theme }) => theme.COLORS.GRAY_2};
  margin-top: 8px;
`;
const Content = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  padding: 24px;
  margin-top: -10px;
`;
const Title = styled.Text`
  font-size: 14px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 24px;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
`;
const Card = styled.View`
  padding: 16px;
  border-radius: 8px;
  align-items: center;
  margin-bottom: 12px;
`;
const CardTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
  margin-bottom: 8px;
`;
const CardText = styled.Text`
  font-size: 14px;
  color: ${({ theme }) => theme.COLORS.GRAY_2};
  text-align: center;
`;
const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
  gap: 12px;
`;
const Box = styled.View`
  flex: 1;
`;

export function Statistics() {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const { percentage, isGood } = route.params;

  const [totalMeals, setTotalMeals] = useState(0);
  const [dietMeals, setDietMeals] = useState(0);
  const [outMeals, setOutMeals] = useState(0);

  async function fetchStatistics() {
    const data = await mealGetAll();
    setTotalMeals(data.length);
    
    const inDiet = data.filter(meal => meal.isDiet).length;
    setDietMeals(inDiet);
    setOutMeals(data.length - inDiet);
  }

  useFocusEffect(useCallback(() => {
    fetchStatistics();
  }, []));

  return (
    <Container style={{ backgroundColor: isGood ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }}>
      <Header>
        <BackButton onPress={() => navigation.goBack()}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>Voltar</Text>
        </BackButton>
        <Value>{percentage}%</Value>
        <Subtitle>das refeições dentro da dieta</Subtitle>
      </Header>
      <Content>
        <Title>Estatísticas gerais</Title>
        
        <Card style={{ backgroundColor: theme.COLORS.GRAY_6 }}>
          <CardTitle>{totalMeals}</CardTitle>
          <CardText>refeições registradas</CardText>
        </Card>

        <Row>
          <Box>
            <Card style={{ backgroundColor: '#E5F0DB' }}>
              <CardTitle>{dietMeals}</CardTitle>
              <CardText>refeições dentro da dieta</CardText>
            </Card>
          </Box>
          <Box>
            <Card style={{ backgroundColor: '#F4E6E7' }}>
              <CardTitle>{outMeals}</CardTitle>
              <CardText>refeições fora da dieta</CardText>
            </Card>
          </Box>
        </Row>
      </Content>
    </Container>
  );
}
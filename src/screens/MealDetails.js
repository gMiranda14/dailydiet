import { Alert, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styled, { useTheme } from 'styled-components/native';
import { mealRemove } from '../storage/mealStorage';

const Container = styled.View`
  flex: 1;
`;
const Header = styled.View`
  padding: 60px 24px 24px;
  flex-direction: row;
  align-items: center;
`;
const TitleHeader = styled.Text`
  font-size: 18px;
  font-weight: bold;
  flex: 1;
  text-align: center;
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
  font-size: 20px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
  margin-bottom: 8px;
`;
const Description = styled.Text`
  font-size: 16px;
  color: ${({ theme }) => theme.COLORS.GRAY_2};
  margin-bottom: 24px;
`;
const Label = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
  margin-bottom: 8px;
`;
const Tag = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.COLORS.GRAY_6};
  padding: 8px 16px;
  border-radius: 1000px;
  align-self: flex-start;
`;
const Dot = styled.View`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  margin-right: 8px;
`;
const EditButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.GRAY_2};
  padding: 16px;
  border-radius: 6px;
  align-items: center;
  margin-bottom: 12px;
  margin-top: auto;
`;
const RemoveButton = styled.TouchableOpacity`
  background-color: transparent;
  border-width: 1px;
  border-color: ${({ theme }) => theme.COLORS.GRAY_1};
  padding: 16px;
  border-radius: 6px;
  align-items: center;
  margin-bottom: 24px;
`;

export function MealDetails() {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const { meal } = route.params;

  async function removeMeal() {
    try {
      await mealRemove(meal.id);
      navigation.navigate('home');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível remover a refeição.');
    }
  }

  function handleRemove() {
    Alert.alert('Remover', 'Deseja realmente excluir o registro da refeição?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sim, excluir', onPress: removeMeal }
    ]);
  }

  return (
    <Container style={{ backgroundColor: meal.isDiet ? theme.COLORS.GREEN_LIGHT : theme.COLORS.RED_LIGHT }}>
      <Header>
        <TitleHeader>Refeição</TitleHeader>
      </Header>
      <Content>
        <Title>{meal.name}</Title>
        <Description>{meal.description}</Description>
        
        <Label>Data e hora</Label>
        <Description>{meal.date} às {meal.time}</Description>
        
        <Tag>
          <Dot style={{ backgroundColor: meal.isDiet ? theme.COLORS.GREEN_DARK : theme.COLORS.RED_DARK }} />
          <Description style={{ marginBottom: 0 }}>
            {meal.isDiet ? 'dentro da dieta' : 'fora da dieta'}
          </Description>
        </Tag>

        <EditButton onPress={() => navigation.navigate('newMeal', { meal })}>
          <Label style={{ color: '#FFF', marginBottom: 0 }}>Editar refeição</Label>
        </EditButton>
        <RemoveButton onPress={handleRemove}>
          <Label style={{ marginBottom: 0 }}>Excluir refeição</Label>
        </RemoveButton>
      </Content>
    </Container>
  );
}
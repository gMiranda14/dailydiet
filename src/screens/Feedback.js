import { useNavigation, useRoute } from '@react-navigation/native';
import styled, { useTheme } from 'styled-components/native';

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.COLORS.GRAY_7};
  padding: 24px;
`;
const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 8px;
`;
const Subtitle = styled.Text`
  font-size: 16px;
  color: ${({ theme }) => theme.COLORS.GRAY_1};
  text-align: center;
  margin-bottom: 40px;
`;
const Button = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.GRAY_2};
  padding: 16px 32px;
  border-radius: 6px;
`;
const ButtonText = styled.Text`
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-weight: bold;
`;

export function Feedback() {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const { isDiet } = route.params;

  return (
    <Container>
      <Title style={{ color: isDiet ? theme.COLORS.GREEN_DARK : theme.COLORS.RED_DARK }}>
        {isDiet ? 'Continue assim!' : 'Que pena!'}
      </Title>
      <Subtitle>
        {isDiet 
          ? 'Você continua dentro da dieta. Muito bem!' 
          : 'Você saiu da dieta dessa vez, mas continue firme!'}
      </Subtitle>
      <Button onPress={() => navigation.navigate('home')}>
        <ButtonText>Ir para a página inicial</ButtonText>
      </Button>
    </Container>
  );
}
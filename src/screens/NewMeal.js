import { useState } from 'react';
import { View, Alert, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import styled, { useTheme } from 'styled-components/native';
import uuid from 'react-native-uuid';
import { mealCreate, mealUpdate } from '../storage/mealStorage';

const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.COLORS.GRAY_7};
`;
const Header = styled.View`
  padding: 60px 24px 24px;
  background-color: ${({ theme }) => theme.COLORS.GRAY_5};
  flex-direction: row;
  align-items: center;
`;
const Title = styled.Text`
  font-size: 18px;
  font-weight: bold;
  flex: 1;
  text-align: center;
`;
const Form = styled.View`
  flex: 1;
  padding: 24px;
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-top-left-radius: 20px;
  border-top-right-radius: 20px;
  margin-top: -10px;
`;
const Label = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: ${({ theme }) => theme.COLORS.GRAY_2};
  margin-bottom: 4px;
  margin-top: 16px;
`;
const Input = styled.TextInput`
  border-width: 1px;
  border-color: ${({ theme }) => theme.COLORS.GRAY_5};
  border-radius: 6px;
  padding: 12px;
  font-size: 16px;
`;
const Row = styled.View`
  flex-direction: row;
  gap: 16px;
`;
const Box = styled.View`
  flex: 1;
`;
const DietButton = styled.TouchableOpacity`
  flex: 1;
  padding: 16px;
  border-radius: 6px;
  align-items: center;
  border-width: 1px;
`;
const ButtonText = styled.Text`
  font-weight: bold;
`;
const SubmitButton = styled.TouchableOpacity`
  background-color: ${({ theme }) => theme.COLORS.GRAY_2};
  padding: 16px;
  border-radius: 6px;
  align-items: center;
  margin-top: auto;
  margin-bottom: 24px;
`;

export function NewMeal() {
  const route = useRoute();
  const navigation = useNavigation();
  const theme = useTheme();
  const mealToEdit = route.params?.meal;

  const [name, setName] = useState(mealToEdit?.name || '');
  const [description, setDescription] = useState(mealToEdit?.description || '');
  const [date, setDate] = useState(mealToEdit?.date || '');
  const [time, setTime] = useState(mealToEdit?.time || '');
  const [isDiet, setIsDiet] = useState(mealToEdit ? mealToEdit.isDiet : true);

  async function handleSave() {
    if (!name || !description || !date || !time) {
      return Alert.alert('Erro', 'Preencha todos os campos.');
    }

    const mealData = {
      id: mealToEdit?.id || uuid.v4(),
      name,
      description,
      date,
      time,
      isDiet
    };

    try {
      if (mealToEdit) {
        await mealUpdate(mealData);
        navigation.navigate('home');
      } else {
        await mealCreate(mealData);
        navigation.navigate('feedback', { isDiet });
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a refeição.');
    }
  }

  return (
    <Container>
      <Header>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text>Voltar</Text>
        </TouchableOpacity>
        <Title>{mealToEdit ? 'Editar refeição' : 'Nova refeição'}</Title>
      </Header>
      
      <Form>
        <Label>Nome</Label>
        <Input value={name} onChangeText={setName} />

        <Label>Descrição</Label>
        <Input value={description} onChangeText={setDescription} multiline numberOfLines={4} textAlignVertical="top" />

        <Row>
          <Box>
            <Label>Data</Label>
            <Input value={date} onChangeText={setDate} keyboardType="numeric" />
          </Box>
          <Box>
            <Label>Hora</Label>
            <Input value={time} onChangeText={setTime} keyboardType="numeric" />
          </Box>
        </Row>

        <Label>Está dentro da dieta?</Label>
        <Row>
          <DietButton 
            style={{
              backgroundColor: isDiet === true ? theme.COLORS.GREEN_LIGHT : theme.COLORS.GRAY_6,
              borderColor: isDiet === true ? theme.COLORS.GREEN_DARK : theme.COLORS.GRAY_6
            }}
            onPress={() => setIsDiet(true)}
          >
            <ButtonText>Sim</ButtonText>
          </DietButton>
          <DietButton 
            style={{
              backgroundColor: isDiet === false ? theme.COLORS.RED_LIGHT : theme.COLORS.GRAY_6,
              borderColor: isDiet === false ? theme.COLORS.RED_DARK : theme.COLORS.GRAY_6
            }}
            onPress={() => setIsDiet(false)}
          >
            <ButtonText>Não</ButtonText>
          </DietButton>
        </Row>

        <SubmitButton onPress={handleSave}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>
            {mealToEdit ? 'Salvar alterações' : 'Cadastrar refeição'}
          </Text>
        </SubmitButton>
      </Form>
    </Container>
  );
}
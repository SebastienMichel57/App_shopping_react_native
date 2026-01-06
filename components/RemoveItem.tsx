import React from "react";
import { FlatList } from "react-native";
import styled from "styled-components/native";

interface RemoveItemProps {
  items: { id: string; text: string; quantity: number }[];
  removeItemFromCategory?: (article: string) => Promise<void>;
  updateQuantity?: (itemId: string, delta: number) => Promise<void>;
}


const RemoveItem: React.FC<RemoveItemProps> = ({ items, removeItemFromCategory, updateQuantity }) => {
    return (
        <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
        <ItemContainer>
          <ItemInfo>
            <ItemText>{item.text}</ItemText>
            {updateQuantity && (
              <QuantityContainer>
                <QuantityButton onPress={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>
                  <QuantityButtonText>-</QuantityButtonText>
                </QuantityButton>
                <QuantityText>{item.quantity}</QuantityText>
                <QuantityButton onPress={() => updateQuantity(item.id, 1)} disabled={item.quantity >= 100}>
                  <QuantityButtonText>+</QuantityButtonText>
                </QuantityButton>
              </QuantityContainer>
            )}
          </ItemInfo>
          {removeItemFromCategory && (
              <RemoveItemListButton onPress={() => removeItemFromCategory(item.text)}>
              <RemoveItemListText>Supprimer</RemoveItemListText>
            </RemoveItemListButton>
          )} 
        </ItemContainer>
      )}
      />
    );
};

export default RemoveItem;

const ItemContainer = styled.View`
display: flex;
align-items: center;
flex-direction: row;
justify-content: space-between;
padding: 8px;
background-color: #fff;
border-bottom-width: 1px;
border-bottom-color: #ccc;
border-radius: 10px;
margin-bottom: 8px;
`;

const ItemInfo = styled.View`
  flex: 1;
  flex-direction: column;
`;

const ItemText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 8px;
`;

const QuantityContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;

const QuantityButton = styled.TouchableOpacity<{ disabled?: boolean }>`
  background-color: ${props => props.disabled ? '#ccc' : '#007bff'};
  width: 28px;
  height: 28px;
  border-radius: 16px;
  justify-content: center;
  align-items: center;
`;

const QuantityButtonText = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 18px;
`;

const QuantityText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  min-width: 30px;
  text-align: center;
`;

const RemoveItemListButton = styled.TouchableOpacity`
  background-color: #f44336;
  padding: 12px;
  border-radius: 8px;
`;

const RemoveItemListText = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 16px;
`;
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { CategoryModel } from '../../data/models/CategoryModel';

type Prop = {
  isLoading: boolean;
  error: string | null;
  categories: CategoryModel[];
  selectedCategory: CategoryModel | null;
  onSelectCategory: (category: CategoryModel) => void;
};

const Categories = (props: Prop) => {
  return (
    <View>
      {props.isLoading ? (
        <Text>Loading...</Text>
      ) : props.error ? (
        <Text>Error: {props.error}</Text>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={props.categories}
          renderItem={({ item }) => {
            const isSelected = props.selectedCategory?.slug === item.slug;

            return (
              <TouchableOpacity
                onPress={() => props.onSelectCategory(item)}
                style={[
                  styles.categoryContainer,
                  isSelected && styles.selectedCategory,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && styles.selectedText,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
};

export default Categories;

const styles = StyleSheet.create({
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    paddingHorizontal: 16,
    paddingVertical: 10,

    backgroundColor: 'white',

    borderRadius: 40,

    marginRight: 10,
  },
  categoryText: {
    fontSize: 14,
    color: '#333',
  },
  selectedCategory: {
    backgroundColor: 'blue',
  },

  selectedText: {
    color: 'white',
  },
});

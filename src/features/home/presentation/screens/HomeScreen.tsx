import React, { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../../store/rootStore';
import { CategoryModel } from '../../data/models/CategoryModel';
import Categories from '../components/Categories';
import {
  productCategoriesThunk,
  productsByCategoryThunk,
} from '../redux/homeThunk';

const HomeScreen = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    loadingCategory,
    categoryFetchError,
    catgoryList,
    loadingProducts,
    productsError,
    productList,
  } = useSelector((state: RootState) => state.home);

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryModel | null>(null);

  useEffect(() => {
    console.log('Loading Categories:', loadingCategory);
    if (categoryFetchError) {
      console.error('Error fetching categories:', categoryFetchError);
    } else {
      console.log('Fetched Categories:', catgoryList);
    }
  }, [loadingCategory, categoryFetchError, catgoryList]);

  useEffect(() => {
    console.log('Loading Products:', loadingProducts);
    if (productsError) {
      console.error('Error fetching products:', productsError);
    } else {
      console.log('Fetched Products:', productList);
    }
  }, [loadingProducts, productsError, productList]);

  useEffect(() => {
    dispatch(productCategoriesThunk());
  }, [dispatch]);

  useEffect(() => {
    console.log('Selected Category:', selectedCategory);

    if (selectedCategory) {
      dispatch(productsByCategoryThunk(selectedCategory.name));
    } else if (catgoryList.length > 0) {
      dispatch(productsByCategoryThunk(catgoryList[0].name));
    }
  }, [selectedCategory, dispatch, catgoryList]);

  return (
    <SafeAreaView>
      <Text>HomeScreen</Text>
      <Categories
        isLoading={loadingCategory}
        error={categoryFetchError}
        categories={catgoryList}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      {/* <FlatList></FlatList> */}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
